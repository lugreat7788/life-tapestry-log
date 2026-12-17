// Supabase Edge Function: wechat-login
// 小程序传 wx.login 的 code，这里换 openid，并返回一个真正的 Supabase session。
// 与邮箱登录共存：用「无密码」方式（admin generate_link → verify OTP）签发会话，
// 不依赖密码，因此用户即使后来绑定了邮箱+自定义密码，微信登录依旧可用。
//
// 需要的环境变量（Supabase 自动注入前 3 个，后 2 个需手动设置）：
//   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SUPABASE_ANON_KEY
//   WX_APPID   —— 小程序 AppID
//   WX_SECRET  —— 小程序 AppSecret（微信公众平台 → 开发管理 → 开发设置）

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_ROLE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const ANON = Deno.env.get("SUPABASE_ANON_KEY")!;
const WX_APPID = Deno.env.get("WX_APPID")!;
const WX_SECRET = Deno.env.get("WX_SECRET")!;

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, "Content-Type": "application/json" },
  });
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  if (req.method !== "POST") return json({ error: "Method Not Allowed" }, 405);

  if (!SUPABASE_URL || !SERVICE_ROLE || !ANON || !WX_APPID || !WX_SECRET) {
    console.error("wechat-login secrets are not fully configured");
    return json({ error: "微信登录配置未完成" }, 503);
  }

  let code: unknown;
  try { ({ code } = await req.json()); } catch { return json({ error: "Invalid JSON body" }, 400); }
  if (typeof code !== "string" || !code.trim()) return json({ error: "code is required" }, 400);

  // 1. code → openid
  const wxUrl = `https://api.weixin.qq.com/sns/jscode2session?appid=${encodeURIComponent(WX_APPID)}&secret=${encodeURIComponent(WX_SECRET)}&js_code=${encodeURIComponent(code)}&grant_type=authorization_code`;
  let wxData: any;
  try {
    const wxRes = await fetch(wxUrl);
    wxData = await wxRes.json();
  } catch (error) {
    console.error("WeChat session exchange failed", error);
    return json({ error: "微信服务暂不可用" }, 502);
  }
  if (!wxData.openid) {
    console.error("WeChat rejected login code", wxData.errcode, wxData.errmsg);
    return json({ error: "微信登录凭证无效或已过期" }, 401);
  }
  const openid: string = wxData.openid;

  const admin = (path: string, init: RequestInit = {}) =>
    fetch(`${SUPABASE_URL}${path}`, {
      ...init,
      headers: {
        "apikey": SERVICE_ROLE,
        "Authorization": `Bearer ${SERVICE_ROLE}`,
        "Content-Type": "application/json",
        ...(init.headers || {}),
      },
    });

  // 2. 查映射，定位/创建用户
  let userId: string;
  let email: string;
  const mapResponse = await admin(`/rest/v1/wechat_bindings?select=user_id&openid=eq.${encodeURIComponent(openid)}`);
  if (!mapResponse.ok) return json({ error: "微信登录服务暂不可用" }, 503);
  const mapRows = await mapResponse.json();
  if (Array.isArray(mapRows) && mapRows.length) {
    userId = mapRows[0].user_id;
    const userResponse = await admin(`/auth/v1/admin/users/${userId}`);
    if (!userResponse.ok) return json({ error: "微信登录服务暂不可用" }, 503);
    const u = await userResponse.json();
    email = u.email;
    if (!email) return json({ error: "微信登录服务暂不可用" }, 503);
  } else {
    email = `wx_${openid}@wechat.local`;
    const createResponse = await admin(`/auth/v1/admin/users`, {
      method: "POST",
      body: JSON.stringify({ email, email_confirm: true, user_metadata: { provider: "wechat", openid } }),
    });
    if (!createResponse.ok) return json({ error: "微信登录服务暂不可用" }, 503);
    const created = await createResponse.json();
    if (!created.id) return json({ error: "微信登录服务暂不可用" }, 503);
    userId = created.id;
    const bindResponse = await admin(`/rest/v1/wechat_bindings`, {
      method: "POST",
      headers: { "Prefer": "return=minimal" },
      body: JSON.stringify({ openid, user_id: userId }),
    });
    if (!bindResponse.ok) {
      await admin(`/auth/v1/admin/users/${userId}`, { method: "DELETE" });
      return json({ error: "微信登录服务暂不可用" }, 503);
    }
  }

  // 3. 无密码签发会话：generate_link 取 OTP → verify 换 session
  const linkResponse = await admin(`/auth/v1/admin/generate_link`, {
    method: "POST",
    body: JSON.stringify({ type: "magiclink", email }),
  });
  if (!linkResponse.ok) return json({ error: "微信登录服务暂不可用" }, 503);
  const gl = await linkResponse.json();
  const otp = gl.email_otp || (gl.properties && gl.properties.email_otp);
  if (!otp) return json({ error: "微信登录服务暂不可用" }, 503);

  const session = await (await fetch(`${SUPABASE_URL}/auth/v1/verify`, {
    method: "POST",
    headers: { "apikey": ANON, "Content-Type": "application/json" },
    body: JSON.stringify({ type: "magiclink", email, token: otp }),
  })).json();
  if (!session.access_token) return json({ error: "微信登录服务暂不可用" }, 503);

  // 返回 { access_token, refresh_token, user, ... }，小程序端直接 setAuth
  return json(session);
});

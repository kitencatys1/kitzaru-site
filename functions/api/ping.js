export const onRequestGet = ({ env }) => Response.json({ ok: true, db: !!env.DB });

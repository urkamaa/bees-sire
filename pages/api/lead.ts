import type { NextApiRequest, NextApiResponse } from 'next'
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' })
  try {
    console.log('LEAD_DEBUG', req.body)
    return res.status(200).json({ ok: true })
  } catch (e:any) {
    return res.status(500).json({ ok:false, error:e?.message||'Unknown' })
  }
}

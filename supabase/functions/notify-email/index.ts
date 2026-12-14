// Edge Function : t'envoie un email à chaque nouveau message (via Resend)
// Secrets à définir : RESEND_API_KEY, NOTIFY_TO (ton email)
Deno.serve(async req => {
  const { record } = await req.json();
  if (!record) return new Response('ignored');
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${Deno.env.get('RESEND_API_KEY')}`,
    },
    body: JSON.stringify({
      from: 'Portfolio <onboarding@resend.dev>',
      to: [Deno.env.get('NOTIFY_TO')],
      reply_to: record.email,
      subject: `Nouveau message de ${record.email}`,
      text: record.message,
    }),
  });
  return new Response(await r.text(), { status: r.status });
});

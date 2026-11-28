// Se ejecuta sola cada semana para que Supabase no se "duerma" por inactividad.
const SB_URL = "https://ahevmeblkcetnxqedjal.supabase.co";
const SB_ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFoZXZtZWJsa2NldG54cWVkamFsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA3MjI2MTEsImV4cCI6MjA5NjI5ODYxMX0.5283LtCqzQ3jKAhDrwUnoZJbPycmWNAt_Js8VHaXqGk";

export default async () => {
  const res = await fetch(`${SB_URL}/rest/v1/perfiles?select=id&limit=1&apikey=${SB_ANON}`, {
    headers: { apikey: SB_ANON, Authorization: `Bearer ${SB_ANON}` },
  });
  console.log("Supabase keep-alive:", res.status);
  return new Response("ok");
};

export const config = { schedule: "@weekly" };

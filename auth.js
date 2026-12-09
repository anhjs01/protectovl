import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
const SUPABASE_URL = 'https://pvwxkobyyzgjqjcphwoi.supabase.co';
const SUPABASE_KEY = 'sb_publishable_iQLPANIsNe57UnOmFg1SVQ_4vjpD92_';
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});
const $ = id => document.getElementById(id);
const message = (text, kind='') => {
  $('authMessage').textContent = text;
  $('authMessage').className = 'auth-message' + (kind ? ' ' + kind : '');
};
function showTab(register) {
  $('loginForm').hidden = register;
  $('registerForm').hidden = !register;
  $('forgotPassword').hidden = register;
  $('tabLogin').setAttribute('aria-selected', String(!register));
  $('tabRegister').setAttribute('aria-selected', String(register));
  message('');
}
$('tabLogin').addEventListener('click', () => showTab(false));
$('tabRegister').addEventListener('click', () => showTab(true));
$('loginForm').addEventListener('submit', async event => {
  event.preventDefault();
  const email = $('loginEmail').value.trim().toLowerCase();
  const password = $('loginPassword').value;
  message('Comprobando tus datos…');
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return message(error.message, 'error');
  const { data: profile, error: profileError } = await supabase.from('profiles').select('username,role').eq('id', data.user.id).single();
  if (profileError) {
    await supabase.auth.signOut();
    return message('La cuenta entró, pero no encontramos su perfil del calendario. Contacta al administrador.', 'error');
  }
  message('Sesión iniciada. Abriendo el calendario…', 'ok');
  location.href = 'calendario.html';
});
$('registerForm').addEventListener('submit', async event => {
  event.preventDefault();
  const username = $('regUsername').value.trim().toLowerCase();
  const email = $('regEmail').value.trim().toLowerCase();
  const password = $('regPassword').value;
  if (!/^[a-z0-9_]{3,32}$/.test(username)) return message('El usuario debe tener entre 3 y 32 caracteres: letras, números o guion bajo.', 'error');
  if (!email) return message('Escribe un correo válido para asociarlo a tu cuenta.', 'error');
  message('Creando tu cuenta…');
  const { data, error } = await supabase.auth.signUp({
    email, password,
    options: { data: { username, display_name: username } }
  });
  if (error) return message(error.message, 'error');
  if (data.session) {
    message('Cuenta creada. Ya puedes entrar al calendario.', 'ok');
    location.href = 'calendario.html';
  } else {
    message('Cuenta creada. Revisa tu correo y confirma la dirección si te llega el mensaje. Después inicia sesión con tu correo y contraseña.', 'ok');
  }
});
$('forgotPassword').addEventListener('click', async () => {
  const email = $('loginEmail').value.trim().toLowerCase();
  if (!email) return message('Escribe primero tu correo y vuelve a tocar este botón.', 'error');
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: location.origin + location.pathname.replace(/[^/]*$/, 'cuenta.html')
  });
  if (error) return message(error.message, 'error');
  message('Si el correo está registrado, recibirás un enlace para restablecer tu contraseña.', 'ok');
});
supabase.auth.onAuthStateChange((event) => {
  if (event === 'PASSWORD_RECOVERY') {
    $('loginForm').hidden = true;
    $('registerForm').hidden = true;
    $('forgotPassword').hidden = true;
    $('tabLogin').hidden = true;
    $('tabRegister').hidden = true;
    $('resetForm').hidden = false;
    message('Escribe tu nueva contraseña para terminar el cambio.', 'ok');
  }
});
$('resetForm').addEventListener('submit', async event => {
  event.preventDefault();
  const password = $('newPassword').value;
  if (password.length < 8) return message('La contraseña debe tener al menos 8 caracteres.', 'error');
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return message(error.message, 'error');
  $('resetForm').hidden = true;
  message('Contraseña actualizada correctamente. Ya puedes iniciar sesión con ella.', 'ok');
  showTab(false);
});
const { data: { session } } = await supabase.auth.getSession();
if (session) {
  const { data: profile } = await supabase.from('profiles').select('username,role').eq('id', session.user.id).maybeSingle();
  if (profile) message('Ya tienes una sesión activa como ' + profile.username + '. Puedes entrar al calendario.', 'ok');
}

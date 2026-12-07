export function getCookie(name) {
  const prefix = `${name}=`;
  const hit = document.cookie.split(';').map((c) => c.trim()).find((c) => c.indexOf(prefix) === 0);
  return hit ? hit.slice(prefix.length) : null;
}

export function setCookie(name, value, days) {
  const d = new Date();
  d.setTime(d.getTime() + days * 864e5);
  document.cookie = `${name}=${value};expires=${d.toUTCString()};path=/`;
}

export function deleteCookie(name) {
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
}

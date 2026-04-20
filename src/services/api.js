export async function fetchProjects() {
  const res = await fetch('https://imdash.pythonanywhere.com/api/user/1/projects/')
  if (!res.ok) throw new Error('Failed to load projects')
  return res.json()
}

const BASE_URL = 'http://10.145.6.79:8000/api'

function getToken() {
  return localStorage.getItem('token')
}

async function request(method, endpoint, body = null) {
  const headers = {
    'Authorization': `Bearer ${getToken()}`,
    'Content-Type': 'application/json',
  }
  const options = { method, headers }
  if (body) options.body = JSON.stringify(body)

  const res = await fetch(`${BASE_URL}${endpoint}`, options)

  if (res.status === 401) {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    // استفاده از router به جای window.location
    import('../router/index.ts').then(m => m.default.push('/'))
    return null
  }

  return res.json()
}

async function uploadFile(endpoint, file) {
  const formData = new FormData()
  formData.append('file', file)
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${getToken()}` },
    body: formData,
  })
  return res.json()
}

async function deleteRequest(endpoint) {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${getToken()}` },
  })
  return res.json()
}

export function useApi() {
  return {
    get: (endpoint) => request('GET', endpoint),
    post: (endpoint, body) => request('POST', endpoint, body),
    put: (endpoint, body) => request('PUT', endpoint, body),
    delete: (endpoint) => deleteRequest(endpoint),
    upload: (endpoint, file) => uploadFile(endpoint, file),
  }
}

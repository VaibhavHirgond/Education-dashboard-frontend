export function listUrl(doctype, filters) {
  var slug = String(doctype || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

  var parts = []
  var routeOptions = {}
  var keys = Object.keys(filters || {})

  for (var index = 0; index < keys.length; index++) {
    var key = keys[index]
    var value = filters[key]

    if (
      value === undefined ||
      value === null ||
      value === '' ||
      (Array.isArray(value) && value.length === 0)
    ) {
      continue
    }

    var encoded = typeof value === 'object'
      ? JSON.stringify(value)
      : String(value)

    routeOptions[key] = value
    parts.push(
      encodeURIComponent(key) + '=' + encodeURIComponent(encoded)
    )
  }

  var path = '/desk/' + slug
  var query = parts.join('&')
  var topWindow = window.top || window

  if (topWindow.frappe) {
    topWindow.frappe.route_options = routeOptions
    return path
  }

  if (query) {
    path += '?' + query
  }
  return path
}

export function deskListUrl(doctype, filters) {
  var slug = String(doctype || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

  var parts = []
  var keys = Object.keys(filters || {})

  for (var index = 0; index < keys.length; index++) {
    var key = keys[index]
    var value = filters[key]

    if (
      value === undefined ||
      value === null ||
      value === '' ||
      (Array.isArray(value) && value.length === 0)
    ) {
      continue
    }

    var encoded = typeof value === 'object'
      ? JSON.stringify(value)
      : String(value)

    parts.push(
      encodeURIComponent(key) + '=' + encodeURIComponent(encoded)
    )
  }

  var path = '/desk/' + slug
  if (parts.length) {
    path += '?' + parts.join('&')
  }
  return path
}

export function dashboardListUrl(doctype, filters) {
  var path = deskListUrl(doctype, filters)
  var separator = path.indexOf('?') >= 0 ? '&' : '?'
  return path + separator + 'from_admin_dashboard=1'
}

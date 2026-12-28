import frappe

@frappe.whitelist(methods=['GET'])
def get_csrf_token():

    if frappe.session.user == 'Guest':
        frappe.throw(
            "Authentication Required",
            frappe.AuthenticationError
        )

    token = frappe.session.data.csrf_token

    if token is None:
        token = frappe.sessions.get_csrf_token()
    return { 'csrf_token': token }
    

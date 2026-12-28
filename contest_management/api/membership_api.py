import frappe
import json
from contest_management.services import membership_service

@frappe.whitelist(methods="POST")
def create_membership_api(member_details):

    if isinstance(member_details, 'str'):
        member_details = frappe.parse_json(member_details)

    membership_doc = membership_service.create_member(member_details)

    return {
        'success': True,
        'data': membership_doc.name,
        'message': "successfully created new member"
    }

@frappe.whitelist(methods='GET')
def retrieve_membership_api(membership_name:str):

    membership_data = membership_service.fetch_membership(membership_name)

    return membership_data

@frappe.whitelist(methods=["GET"])
def retrieve_membership_list_api(
    fields: str = None,
    filters: str = None,
    offset: str = "0",
    limit: str = "20"
):

    try:
        selected_fields = json.loads(fields) if fields else ["*"]
        selected_filters = json.loads(filters) if filters else {}

        offset = int(offset)
        limit = int(limit)

    except (json.JSONDecodeError, ValueError, TypeError):
        frappe.throw("Invalid request parameters")

    if not isinstance(selected_fields, list):
        frappe.throw("Fields must be a list")

    if not isinstance(selected_filters, dict):
        frappe.throw("Filters must be a dictionary")

    if offset < 0 or limit < 1 or limit > 100:
        frappe.throw("Invalid pagination parameters")

    return membership_service.fetch_membership_list(
        selected_fields,
        selected_filters,
        offset,
        limit
    )

@frappe.whitelist(methods='GET')
def retrieve_area_api(area_name:str):

    data = membership_service.fetch_area(area_name)

    return data


@frappe.whitelist(methods=["GET"])
def retrieve_area_list_api(
    fields: str = None,
    filters: str = None,
    offset: str = "0",
    limit: str = "20"
):

    try:
        selected_fields = json.loads(fields) if fields else ["*"]
        selected_filters = json.loads(filters) if filters else {}

        offset = int(offset)
        limit = int(limit)

    except (json.JSONDecodeError, ValueError, TypeError):
        frappe.throw("Invalid request parameters")

    if not isinstance(selected_fields, list):
        frappe.throw("Fields must be a list")

    if not isinstance(selected_filters, dict):
        frappe.throw("Filters must be a dictionary")

    if offset < 0 or limit < 1 or limit > 100:
        frappe.throw("Invalid pagination parameters")

    return membership_service.fetch_area_list(
        selected_fields,
        selected_filters,
        offset,
        limit
    )

@frappe.whitelist(methods=['GET'])
def retrieve_member_api(name: str):

    data = membership_service.fetch_member(name)

    return data

@frappe.whitelist(methods=['GET'])
def retrieve_member_list_api(
    fields: str = None, 
    filters: str = None, 
    offset: int = 0, 
    limit: int = 20
    ):

    try:
        selected_fields = json.loads(fields) if fields else ["*"]
        selected_filters = json.loads(filters) if filters else {}

        offset = int(offset)
        limit = int(limit)

    except (json.JSONDecodeError, ValueError, TypeError):
        frappe.throw("Invalid request parameters")

    if not isinstance(selected_fields, list):
        frappe.throw("Fields must be a list")

    if not isinstance(selected_filters, dict):
        frappe.throw("Filters must be a dictionary")

    if offset < 0 or limit < 1 or limit > 100:
        frappe.throw("Invalid pagination parameters")

    data = membership_service.fetch_member_list(
        selected_fields, selected_filters, offset, limit)

    return data
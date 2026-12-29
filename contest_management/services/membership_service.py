import frappe
from datetime import datetime
from typing import Any
from frappe.query_builder import DocType

"""
required user details input 
{
    member_name: string,
    phone: string,
    area_id: string,
    membership_id: string,
    date: date  
}
"""
def create_member(member_details):

    member_doc = frappe.get_doc({
        'doctype': "member",
        "member_name": member_details['member_name'],
        "phone": member_details['phone'],
        "area_history": [
            {
                "area_id": member_details['area_id'],
                "date": member_details['date']
            }
        ],
        "membership_change": [
            {
                "membership_id": member_details['membership_id'],
                'date': member_details['date']
            }
        ]
    })

    member_doc.insert()

    return member_doc


DOCTYPE_CONFIG = {
    "member": {
        "doctype": "member",
        "joins": {
            "membership": {
                "parent_field": "member_membership",
                "target_field": "name"
            },
            "area": {
                "parent_field": "member_area",
                "target_field": "name"
            }
        }
    },
    "membership": {
        "doctype": "membership"
    },
    "area": {
        "doctype": "area"
    }
}

# Maximum number of records per request
MAX_LIMIT = 500

# Fields available by default in Frappe DocTypes
STANDARD_FIELDS = {
    "name",
    "owner",
    "creation",
    "modified",
    "modified_by",
    "docstatus",
    "idx"
}

def get_valid_fields(alias):
    config = DOCTYPE_CONFIG.get(alias)

    if not config:
        frappe.throw(f"Invalid DocType alias: {alias}")

    doctype = config["doctype"]

    # Check DocType read permission
    if not frappe.has_permission(doctype, "read"):
        frappe.throw(
            f"Not permitted to read {doctype}",
            frappe.PermissionError
        )

    meta = frappe.get_meta(doctype)

    # Only database-backed fields
    valid_fields = set(meta.get_valid_columns())
    valid_fields.update(STANDARD_FIELDS)

    return meta, valid_fields


def validate_field(alias, fieldname):
    if not isinstance(fieldname, str) or not fieldname:
        frappe.throw("Invalid field name")

    meta, valid_fields = get_valid_fields(alias)

    if fieldname not in valid_fields:
        frappe.throw(
            f"Invalid field '{fieldname}' for "
            f"{DOCTYPE_CONFIG[alias]['doctype']}"
        )

    # Do not expose password fields through this API
    df = meta.get_field(fieldname)

    if df and df.fieldtype == "Password":
        frappe.throw(
            f"Field '{fieldname}' cannot be retrieved"
        )

    return fieldname

allowed_member_fields = {
    'name',
    'member_name',
    'member_area',
    'member_membership',
    'phone',
    'area_name',
    'membership_name'
}

def fetch_member(name):

    doc = frappe.get_doc(
        'member',
        name
    )

    area_doc = None
    if doc.member_area:
        area_doc = frappe.get_doc(
            'area',
            doc.member_area
        )

    membership_doc = None
    if doc.member_membership:
        membership_doc = frappe.get_doc(
            'membership',
            doc.member_membership
        )

    Area = frappe.qb.DocType('area')
    Membership = frappe.qb.DocType('membership')
    AreaHistory = frappe.qb.DocType('area_history')
    MembershipHistory = frappe.qb.DocType('membership_history')

    area_history_query = (
        frappe.qb.from_(AreaHistory)
        .inner_join(Area)
        .on(AreaHistory.area_id == Area.name)
        .select(
            Area.name.as_('area_id'),
            AreaHistory.date.as_('date'),
            Area.area_name.as_('area_name')
        )
        .where(AreaHistory.parent == doc.name)
    )
    membership_history_query = (
        frappe.qb.from_(MembershipHistory)
        .inner_join(Membership)
        .on(MembershipHistory.membership_id == Membership.name)
        .select(
            Membership.name.as_('memmbership_id'),
            MembershipHistory.date.as_('date'),
            Membership.membership_name.as_('membership_name')
        )
        .where(MembershipHistory.parent == doc.name)
    )


    area_history_list = area_history_query.run(as_dict=True)

    membership_history_list = membership_history_query.run(as_dict=True)

    return {
        "name": doc.name,
        "member_name": doc.member_name,
        "phone": doc.phone if doc.phone else "",
        "area": doc.member_area ,
        "area_name": area_doc.area_name if area_doc else "",
        "membership": doc.member_membership,
        "membership_name": membership_doc.membership_name if membership_doc else "",
        "area_history": area_history_list,
        "membership_history": membership_history_list,
    }
    
def fetch_member_list(fields: list[str], filters:dict[str, Any], offset:int=0, limit:int=20):

    if '*' in fields:
        fields = list(allowed_member_fields)
    else:
        fields = [x for x in fields if x in allowed_member_fields]

    filters = {k:v for k,v in filters.items() if k in allowed_member_fields}

    Member = frappe.qb.DocType('member')
    Area = frappe.qb.DocType('area')
    Membership = frappe.qb.DocType('membership')

    fields_translator = {
        'name': Member.name,
        'member_name': Member.member_name,
        'member_area': Member.member_area,
        'member_membership': Member.member_membership,
        'phone': Member.phone,
        'area_name': Area.area_name,
        'membership_name': Membership.membership_name
    }
    filter_translator = {
        'member_name': Member.member_name,
        'area_name': Area.area_name,
        'membership_name': Membership.membership_name
    }


    member_list_query = (
        frappe.qb.from_(Member)
        .left_join(Area)
        .on(Member.member_area == Area.name)
        .left_join(Membership)
        .on(Member.member_membership == Membership.name)
        .select(
            *(
                fields_translator[field].as_(field)
                for field in fields
                if field in fields_translator
            )        
        )
    )

    for field, value in filters.items():
        if field in filter_translator and value:
            member_list_query = member_list_query.where(filter_translator[field].like(f'%{value}%'))

    member_list_query = member_list_query.offset(offset).limit(limit + 1)
    member_list_query = member_list_query.orderby(Member.creation, order=frappe.qb.desc)

    member_list = member_list_query.run(as_dict=True)

    return {'data': member_list[:limit], 'limit': limit, 'offset': offset, 'nextPage': len(member_list[limit:])}

allowed_membership_fields = {
    'name',
    'membership_name'
}

def fetch_membership(name: str):

    doc = frappe.get_doc(
        'membership',
        name
    )

    return {'name': doc.name, 'membership_name': doc.membership_name}

def fetch_membership_list(fields: list[str], filters:dict[str, Any], offset:int=0, limit:int=20):

    if '*' in fields:
        fields = list(allowed_membership_fields)
    else:
        fields = [x for x in fields if x in allowed_membership_fields]

    filters = {k:v for k,v in filters.items() if k in allowed_membership_fields}

    docs = frappe.get_list(
        'membership',
        fields=fields,
        filters=filters,
        offset=offset,
        limit=limit
    )

    return docs

allowed_area_fields = {
    'name',
    'area_name',
    'start',
    'end'
}

def fetch_area(name: str):

    doc = frappe.get_doc(
        'area',
        name
    )

    data = {
        'name': doc.name, 
        'area_name': doc.area_name,
        'start': doc.start,
        'end': doc.end
        }

    return data

def fetch_area_list(fields: list[str], filters:dict[str, Any], offset:int=0, limit:int=20):

    if '*' in fields:
        fields = list(allowed_area_fields)
    else:
        fields = [x for x in fields if x in allowed_area_fields]

    filters = {k:v for k,v in filters.items() if k in allowed_area_fields}

    docs = frappe.get_list(
        'area',
        fields=fields,
        filters=filters,
        offset=offset,
        limit=limit
    )

    return docs
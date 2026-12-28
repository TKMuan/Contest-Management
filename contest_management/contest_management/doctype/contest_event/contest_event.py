# Copyright (c) 2026, TKMuan and contributors
# For license information, please see license.txt

# import frappe
from frappe.model.document import Document


class ContestEvent(Document):
	# begin: auto-generated types
	# This code is auto-generated. Do not modify anything in this block.

	from typing import TYPE_CHECKING

	if TYPE_CHECKING:
		from contest_management.contest_management.doctype.point_allocation.point_allocation import PointAllocation
		from frappe.types import DF

		contest_id: DF.Link | None
		event_name: DF.Data | None
		event_point_allocation: DF.Table[PointAllocation]
	# end: auto-generated types

	_DOCTYPE_NAME = "Contest Event"

# Copyright (c) 2026, TKMuan and contributors
# For license information, please see license.txt

# import frappe
from frappe.model.document import Document


class EventResult(Document):
	# begin: auto-generated types
	# This code is auto-generated. Do not modify anything in this block.

	from typing import TYPE_CHECKING

	if TYPE_CHECKING:
		from frappe.types import DF

		event_id: DF.Link | None
		final_standing: DF.Int
		parent: DF.Data
		parentfield: DF.Data
		parenttype: DF.Data
		participation_id: DF.Link | None
		points_gained: DF.Int
	# end: auto-generated types

	_DOCTYPE_NAME = "Event Result"

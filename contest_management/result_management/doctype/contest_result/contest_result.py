# Copyright (c) 2026, TKMuan and contributors
# For license information, please see license.txt

# import frappe
from frappe.model.document import Document


class ContestResult(Document):
	# begin: auto-generated types
	# This code is auto-generated. Do not modify anything in this block.

	from typing import TYPE_CHECKING

	if TYPE_CHECKING:
		from contest_management.result_management.doctype.event_result.event_result import EventResult
		from frappe.types import DF

		contest_id: DF.Link | None
		contest_standings: DF.Table[EventResult]
	# end: auto-generated types

	_DOCTYPE_NAME = "Contest Result"

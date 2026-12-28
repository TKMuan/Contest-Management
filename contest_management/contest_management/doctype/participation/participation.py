# Copyright (c) 2026, TKMuan and contributors
# For license information, please see license.txt

# import frappe
from frappe.model.document import Document


class Participation(Document):
	# begin: auto-generated types
	# This code is auto-generated. Do not modify anything in this block.

	from typing import TYPE_CHECKING

	if TYPE_CHECKING:
		from contest_management.contest_management.doctype.participant.participant import Participant
		from frappe.types import DF

		area_id: DF.Link | None
		area_name: DF.Data | None
		event_id: DF.Link | None
		participants: DF.Table[Participant]
		participation_alias: DF.Data
	# end: auto-generated types

	_DOCTYPE_NAME = "Participation"

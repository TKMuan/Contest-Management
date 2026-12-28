# Copyright (c) 2026, TKMuan and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document
from frappe.utils import today as frappe_today

class membership(Document):
	# begin: auto-generated types
	# This code is auto-generated. Do not modify anything in this block.

	from typing import TYPE_CHECKING

	if TYPE_CHECKING:
		from frappe.types import DF

		membership_name: DF.Data | None
	# end: auto-generated types

	_DOCTYPE_NAME = "membership"

# Copyright (c) 2026, TKMuan and contributors
# For license information, please see license.txt

# import frappe
from frappe.model.document import Document


class Contest(Document):
	# begin: auto-generated types
	# This code is auto-generated. Do not modify anything in this block.

	from typing import TYPE_CHECKING

	if TYPE_CHECKING:
		from contest_management.contest_management.doctype.point_allocation.point_allocation import PointAllocation
		from frappe.types import DF

		contest_title: DF.Data
		duration_type: DF.Literal["Single Event", "Multiple Event"]
		end_date: DF.Date | None
		participation_type: DF.Literal["Individual", "Area", "Group"]
		point_allocation: DF.Table[PointAllocation]
		point_allocation_type: DF.Literal["Membership", "Assignment"]
		result_calc_type: DF.Literal["Standing", "Tally"]
		start_date: DF.Date | None
	# end: auto-generated types

	_DOCTYPE_NAME = "Contest"

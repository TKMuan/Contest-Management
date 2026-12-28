# Copyright (c) 2026, TKMuan and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document
from frappe.utils import today as frappe_today


class member(Document):
	# begin: auto-generated types
	# This code is auto-generated. Do not modify anything in this block.

	from typing import TYPE_CHECKING

	if TYPE_CHECKING:
		from contest_management.member_management.doctype.area_history.area_history import area_history
		from contest_management.member_management.doctype.membership_history.membership_history import membership_history
		from frappe.types import DF

		area_history: DF.Table[area_history]
		member_area: DF.Link | None
		member_membership: DF.Link | None
		member_name: DF.Data | None
		membership_history: DF.Table[membership_history]
		pfp: DF.AttachImage | None
		phone: DF.Phone | None
	# end: auto-generated types

	_DOCTYPE_NAME = "member"

	def validate(self):


		logger =  frappe.logger(self._DOCTYPE_NAME)

		old_doc = self.get_doc_before_save()

		today = frappe_today()

		if old_doc is None:
			if self.member_area:
				self.append(
					'area_history',
					{
						"area_id": self.member_area,
						"date": today
					}
					)
			if self.member_membership:
				self.append(
					'membership_history',
					{
						'membership_id': self.member_membership,
						'date': today
					}
				)

		else:
			if old_doc.member_area != self.member_area:
				self.append(
					'area_history',
					{
						"area_id": self.member_area,
						"date": today
					}
					)

			if old_doc.member_membership != self.member_membership:
				self.append(
					'membership_history',
					{
						'membership_id': self.member_membership,
						'date': today
					}
				)

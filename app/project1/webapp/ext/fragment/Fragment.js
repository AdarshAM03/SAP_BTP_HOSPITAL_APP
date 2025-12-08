sap.ui.define([
    "sap/ui/core/mvc/Controller",
	"sap/ui/model/json/JSONModel",
	"sap/ui/core/IconPool",
	"sap/m/Dialog",
	"sap/m/Button",
	"sap/m/library",
	"sap/m/List",
	"sap/m/StandardListItem",
	"sap/m/Text"
], function (Controller, JSONModel, IconPool, Dialog, Button, mobileLibrary, List, StandardListItem, Text) {
    "use strict";


	return Controller.extend("project1.ext.fragment.Fragment", {

		onInit: function () {
			var oModel = new JSONModel(sap.ui.require.toUrl("sap/ui/demo/mock/products.json"));
			this.getView().setModel(oModel);
		},

		// onDefaultDialogPress: function () {
		// 	debugger
		// 	if (!this.oDefaultDialog) {
		// 		this.oDefaultDialog = new Dialog({
		// 			title: "Available Products",
		// 			content: new List({
		// 				items: {
		// 					path: "/ProductCollection",
		// 					template: new StandardListItem({
		// 						title: "{Name}",
		// 						counter: "{Quantity}"
		// 					})
		// 				}
		// 			}),
		// 			beginButton: new Button({
		// 				type: ButtonType.Emphasized,
		// 				text: "OK",
		// 				press: function () {
		// 					this.oDefaultDialog.close();
		// 				}.bind(this)
		// 			}),
		// 			endButton: new Button({
		// 				text: "Close",
		// 				press: function () {
		// 					this.oDefaultDialog.close();
		// 				}.bind(this)
		// 			})
		// 		});

		// 		// to get access to the controller's model
		// 		this.getView().addDependent(this.oDefaultDialog);
		// 	}

		// 	this.oDefaultDialog.open();
		// },
		// handleSelectToday: function (params) {
		// 	debugger
		// }

    });
});

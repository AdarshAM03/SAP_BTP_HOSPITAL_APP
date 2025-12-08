sap.ui.define([
    "sap/m/MessageToast",
    "sap/m/Dialog",
    "sap/m/Button",
    "sap/m/Input",
    "sap/m/Label",
    "sap/m/VBox",
    "sap/m/HBox"
], function (MessageToast, Dialog, Button, Input, Label, VBox, HBox) {
    'use strict';

    return {
        AjaxCreate: function (oContext, aSelectedContexts) {

            if (!this._oDialog) {

                // Build Dialog
                this._oDialog = new Dialog({
                    title: "Create Patient",
                    content: new VBox({
                        items: [

                            // Name
                            new Label({ text: "Patient Name" }),
                            new Input("nameInput", { placeholder: "Enter Name" }),

                            // Age
                            new Label({ text: "Age" }),
                            new Input("ageInput", {
                                placeholder: "Enter Age",
                                type: "Number"
                            }),

                            // Phone
                            new Label({ text: "Phone Number" }),
                            new Input("phoneInput", { placeholder: "Enter Phone" })
                        ]
                    }),

                    // Footer Buttons (Save + Save as Draft + Cancel)
                    buttons: [

                        // Save Button
                        new Button({
                            text: "Save",
                            type: "Emphasized",
                            press: async function () {
                                const name = sap.ui.getCore().byId("nameInput").getValue();
                                const age = sap.ui.getCore().byId("ageInput").getValue();
                                const phone = sap.ui.getCore().byId("phoneInput").getValue();


                                MessageToast.show("Saved: " + name);
                                this._oDialog.close();
                            }.bind(this)
                        }),

                        // Save as Draft Button
                        new Button({
                            text: "Save as Draft",
                            type: "Default",
                            press: async function () {
                                debugger
                                const name = sap.ui.getCore().byId("nameInput").getValue();
                                const age = sap.ui.getCore().byId("ageInput").getValue();
                                const phone = sap.ui.getCore().byId("phoneInput").getValue();
                                const id = "peol" + Date.now();
                                await  jQuery.ajax({
                                    url: "/odata/v4/my/Patients?IsActiveEntity=true",
                                    method: "POST",
                                    contentType: "application/json",
                                    data: JSON.stringify({
                                        pId: id,
                                        pName: name,
                                        pAge: parseInt(age),
                                        pPhone: phone,
                                        pCity: "",
                                        Status: "unverified"
                                    }),
                                    success: function (result) {
                                        MessageToast.show("Saved! ID = " + result.value);
                                    },
                                    error: function (err) {
                                        MessageToast.show("Error while saving!");
                                        console.error(err);
                                    }
                                });

                                MessageToast.show("Draft Saved for: " + name);
                                this._oDialog.close();
                            }.bind(this)
                        }),

                        // Cancel Button
                        new Button({
                            text: "Cancel",
                            press: function () {
                                this._oDialog.close();
                            }.bind(this)
                        })
                    ]
                });
            }

            this._oDialog.open();
        }
    };
});

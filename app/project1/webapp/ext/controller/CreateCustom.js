sap.ui.define([
    "sap/m/Dialog",
    "sap/m/Button",
    "sap/m/Input",
    "sap/m/Label",
    "sap/m/VBox",
    "sap/m/HBox",
    "sap/m/MessageToast"
], function (Dialog, Button, Input, Label, VBox, HBox, MessageToast) {
    "use strict";

    return {

        CustomCreate: function () {
            debugger
            var oName = new Input({ width: "200px" });
            var oAge = new Input({ type: "Number", width: "200px" });
            var oPhone = new Input({ width: "200px", maxLength: 10 });

            var oSaveBtn = new Button({
                text: "Save",
                enabled: false,
                press: function () {

                    let oModel = sap.ui.core.Element.getElementById("project1::PatientsList--fe::table::Patients::LineItem::CustomAction::4").getModel();
                    let oContext = oModel.bindContext("/createPatient(...)");

                    // var oModel = this.getView().getModel();   // project1::PatientsList--fe::table::Patients::LineItem::CustomAction::4

                    // var oContext = oModel.bindContext("/createPatient(...)");
                    debugger
                    oContext.setParameter("name", oName.getValue());
                    oContext.setParameter("age", parseInt(oAge.getValue(), 10));
                    oContext.setParameter("phone", oPhone.getValue());

                    oContext.execute().then(function () {

                        var result = oContext.getBoundContext().getObject();
                        MessageToast.show("Saved! ID = " + result.value);  // result.value is Integer returned
                        oDialog.close();

                    }).catch(function (err) {
                        MessageToast.show("Error occurred!");
                        console.error(err);
                    });
                    oDialog.close();
                }
            });

            var oDraftBtn = new Button({
                text: "Draft",
                enabled: false,
                press: function () {
                    MessageToast.show("Draft Saved!");
                    let oModel = sap.ui.core.Element.getElementById("project1::PatientsList--fe::table::Patients::LineItem::CustomAction::4").getModel();
                    let oContext = oModel.bindContext("/createPatientDraft1(...)");

                    // var oModel = this.getView().getModel();   // project1::PatientsList--fe::table::Patients::LineItem::CustomAction::4

                    // var oContext = oModel.bindContext("/createPatient(...)");
                    debugger
                    oContext.setParameter("name", oName.getValue());
                    oContext.setParameter("age", parseInt(oAge.getValue(), 10));
                    oContext.setParameter("phone", oPhone.getValue());

                    oContext.execute()
                    oDialog.close();
                }
            });

            
            var oCancelBtn = new Button({
                text: "Cancel",
                press: function () {
                    oDialog.close();
                }
            });

            function validate() {
                var valid =
                    oName.getValue().trim() &&
                    oAge.getValue().trim() &&
                    /^[0-9]{10}$/.test(oPhone.getValue());

                oSaveBtn.setEnabled(valid);
                oDraftBtn.setEnabled(valid);
            }

            oName.attachLiveChange(validate);
            oAge.attachLiveChange(validate);
            oPhone.attachLiveChange(validate);
            debugger
            var oVBox = new VBox({
                items: [
                    new HBox({ items: [new Label({ text: "Name:", width: "120px" }), oName] }),
                    new HBox({ items: [new Label({ text: "Age:", width: "120px" }), oAge] }),
                    new HBox({ items: [new Label({ text: "Phone:", width: "120px" }), oPhone] })
                ]
            });

            var oDialog = new Dialog({
                title: "Patient Details",
                contentWidth: "420px",
                content: [oVBox],

                
                buttons: [
                    oSaveBtn,
                    oDraftBtn,
                    oCancelBtn
                ],

                afterClose: function () { oDialog.destroy(); }
            });

            oDialog.open();
        }
    };
});
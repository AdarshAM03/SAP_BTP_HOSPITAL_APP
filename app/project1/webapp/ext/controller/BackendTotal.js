sap.ui.define([
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (MessageToast, MessageBox) {
    'use strict';

    return {
        /**
         * Generated event handler.
         *
         * @param oContext the context of the page on which the event was fired. `undefined` for list report page.
         * @param aSelectedContexts the selected contexts of the table rows.
         */
        totalCalc: async function (oContext, aSelectedContexts) {
            debugger
            // const url = window.location.href;
            // const match = url.match(/pId='(\d+)'/);
            // const pId = match?.[1];

            const oModel = sap.ui.core.Element.getElementById("project1::PatientsObjectPage--fe::ObjectPageDynamicHeaderTitle-_actionsToolbar").getModel()
            try {
                const pId = sap.ui.core.Element.getElementById("project1::PatientsObjectPage--fe::FormContainer::GeneratedFacet1::FormElement::DataField::pId::Field-display").getText();
                const oFunction = oModel.bindContext("/total(...)");
                oFunction.setParameter("pId", pId);

                await oFunction.execute();

                

                const result = oFunction.getBoundContext().getObject();
                const total = result.Total;

                //MessageToast.show("Total = " + total);
                // MessageBox.success("total is =" + total)
                if (total !== 0) {
                    MessageBox.success("total is = " + total)
                } else {
                    MessageBox.warning(`Patient dont have any visits`)
                }
            } catch (e) {
                MessageToast.show("Error calling function: " + e.message);
            }
        }
    };
});

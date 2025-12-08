sap.ui.define([
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function(MessageToast,MessageBox) {
    'use strict';

    return {
        /**
         * Generated event handler.
         *
         * @param oContext the context of the page on which the event was fired. `undefined` for list report page.
         * @param aSelectedContexts the selected contexts of the table rows.
         */
        calcTotal: function(oContext, aSelectedContexts) {
            debugger
            const visits = sap.ui.core.Element.getElementById("project1::PatientsObjectPage--fe::table::patientsTovisits::LineItem::Visits-innerTable").getItems()
            
            let sum=0
            for(let v of visits){
                let visit = v.getBindingContext().getObject();
                sum += visit.price;
            }
            

            if(sum!==0){
                MessageBox.success(`Total amount is ${sum}`)
            }else{
                MessageBox.warning(`Patients dont have any visits`)
            }

            
            
        }
    };
});

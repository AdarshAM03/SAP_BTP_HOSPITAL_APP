sap.ui.define([
    "sap/m/MessageToast"
], function(MessageToast) {
    'use strict';

    return {
        /**
         * Generated event handler.
         *
         * @param oEvent the event object provided by the event provider.
         */
        onPress: function(oEvent) {
            MessageToast.show("Custom handler invoked.");

            const sName    = this.byId("nameIp").getValue();
            const sAge     = this.byId("ageIp").getValue();
            const sEmail   = this.byId("emailIp").getValue();
            const sCity    = this.byId("cityIp").getValue();
            const sCountry = this.byId("countryId").getValue();

            console.log("Name:", sName);
            console.log("Age:", sAge);
            console.log("Email:", sEmail);
            console.log("City:", sCity);
            console.log("Country:", sCountry);

        }
    };
});

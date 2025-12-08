sap.ui.define(['sap/ui/core/mvc/ControllerExtension'], function (ControllerExtension) {
	'use strict';

	return ControllerExtension.extend('project1.ext.controller.Obj2controller', {
		// this section allows to extend lifecycle hooks or hooks provided by Fiori elements
		override: {
			/**
			 * Called when a controller is instantiated and its View controls (if available) are already created.
			 * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
			 * @memberOf project1.ext.controller.Obj2controller
			 */

			onInit: function () {

				// you can access the Fiori elements extensionAPI via this.base.getExtensionAPI
				var oModel = this.base.getExtensionAPI().getModel();
				//debugger
			},
			
			editFlow: {
				onBeforeEdit: function (oContext) {
					


					// 	const status = sap.ui.core.Element.getElementById("project1::PatientsObjectPage--fe::FormContainer::GeneratedFacet1::FormElement::DataField::Status::Field-display").getText()

					// 	console.log("Status:", status);

					// 	if (status === "unverified") {
					// 		const oEditButton = sap.ui.core.Element.getElementById(
					// 			"project1::PatientsObjectPage--fe::StandardAction::Edit").setEnabled(flase)
					// 	}
					// }
				}
			},

			routing: {
	// 			onBeforeBinding: function (oContext) {
					
	// 				console.log("Before Binding", oContext);
	// 			},
	// 			onAfterBinding: async function (oContext) {
					

	// 				// Wait for FE to finish creating controls
	// 				//setTimeout(() => {
	// 				const status1 = await oContext.requestObject();
	// 				// 1. Get the table
	// 				const oTable = sap.ui.getCore().byId(
	// 					"project1::PatientsObjectPage--fe::table::patientsTovisits::LineItem::Visits-innerTable"
	// 				);

	// 				if (!oTable) {
	// 					console.log("Child table not found yet!");
	// 					return;
	// 				}

	// 				// 2. Get binding for rows
	// 				const oBinding = oTable.getBinding("items");

	// 				if (!oBinding) {
	// 					console.log("Child table binding not ready!");
	// 					return;

	// 				}
	// 				oBinding.attachEventOnce("dataReceived", async () => {
	// 					debugger
	// 					const contexts = binding.getContexts(); // NOW it has values

	// 					const childData = await Promise.all(
	// 						contexts.map(c => c.requestObject())
	// 					);

						
	// 					console.log("Child table rows:", childData);



	// 					// 3. Get loaded data
	// 					// const aRows =  oBinding.getCurrentContexts().map(c => c.getObject());

	// 					// console.log("Child table rows:", aRows);

	// 					// // ---- Now you can check status of rows ----
	// 					// const hasUnverified = aRows.some(r => r.patientStatus === "unverified");

	// 					// if (hasUnverified) {
	// 					// 	const oEditButton = sap.ui.getCore().byId(
	// 					// 		"patient::patientObjectPage--fe::StandardAction::Edit"
	// 					// 	);
	// 					// 	if (oEditButton) oEditButton.setEnabled(false);
	// 					//	}

	// 					//}, 300);  // small delay to ensure table is rendered
	// 				}
	// )}
			},

			// onAfterBinding: async function (oContext,oEvent) {
			// 	debugger
			// 	const status1 = await oContext.requestObject();
			// 	const status = status1.Status;

			// 	// const status = sap.ui.core.Element.getElementById("project1::PatientsObjectPage--fe::FormContainer::GeneratedFacet1::FormElement::DataField::Status::Field-display").getText()

			// 	console.log("Status:", status ,oContext.getObject());

			// 	if (status === "unverified") {
			// 		const oEditButton = sap.ui.core.Element.getElementById(
			// 			"project1::PatientsObjectPage--fe::StandardAction::Edit").setEnabled(false)
			// 	}else{
			// 		sap.ui.core.Element.getElementById(
			// 			"project1::PatientsObjectPage--fe::StandardAction::Edit").setEnabled(true)
			// 	}
			// },
			// onPageReady: function (oEvent) {
				
			// 	console.log("Page is fully initialized!");
			// }
		},

		// onBeforeRendering: function () {
		// 	debugger;
		// 	console.log("View will render soon");
		// },
		// onAfterRendering: function (oContext) {
		// 	debugger;

		// const oStatusField = sap.ui.core.Element.getElementById("project1::PatientsObjectPage--fe::FormContainer::GeneratedFacet1::FormElement::DataField::Status::Field-display").getText()

		// // let status = oStatusField ? oStatusField.getText() : "NOT FOUND";
		// console.log(oStatusField)
		// if(oStatusField==='unverified'){
		// 	sap.ui.core.Element.getElementById("project1::PatientsObjectPage--fe::StandardAction::Edit").setEnabled(false)
	})
		
});

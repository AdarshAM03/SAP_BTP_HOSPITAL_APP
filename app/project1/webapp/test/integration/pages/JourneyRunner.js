sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"project1/test/integration/pages/PatientsList",
	"project1/test/integration/pages/PatientsObjectPage",
	"project1/test/integration/pages/VisitsObjectPage"
], function (JourneyRunner, PatientsList, PatientsObjectPage, VisitsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('project1') + '/test/flp.html#app-preview',
        pages: {
			onThePatientsList: PatientsList,
			onThePatientsObjectPage: PatientsObjectPage,
			onTheVisitsObjectPage: VisitsObjectPage
        },
        async: true
    });

    return runner;
});


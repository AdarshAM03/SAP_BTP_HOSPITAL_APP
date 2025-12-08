sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';
    debugger
    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'project1',
            componentId: 'PatientsList',
            contextPath: '/Patients'
        },
        CustomPageDefinitions
    );
});
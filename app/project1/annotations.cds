using MyService as service from '../../srv/service';
annotate service.Patients with @(
    UI.FieldGroup #GeneratedGroup : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Label : 'ID',
                Value : pId,
            },
            {
                $Type : 'UI.DataField',
                Label : 'Name',
                Value : pName,
            },
            {
                $Type : 'UI.DataField',
                Label : 'Age',
                Value : pAge,
            },
            {
                $Type : 'UI.DataField',
                Label : 'Phone',
                Value : pPhone,
            },
            {
                $Type : 'UI.DataField',
                Label : 'City',
                Value : pCity,
            },
            {
                $Type : 'UI.DataField',
                Value : Status,
                Label : 'Status',
            },
        ],
    },
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            ID : 'GeneratedFacet1',
            Label : 'General Information',
            Target : '@UI.FieldGroup#GeneratedGroup',
        },
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'Visits',
            ID : 'Visits',
            Target : 'patientsTovisits/@UI.LineItem#Visits',
        },
    ],
    UI.LineItem : [
        {
            $Type : 'UI.DataField',
            Label : 'ID',
            Value : pId,
        },
        {
            $Type : 'UI.DataField',
            Label : 'Name',
            Value : pName,
        },
        {
            $Type : 'UI.DataField',
            Label : 'Age',
            Value : pAge,
        },
        {
            $Type : 'UI.DataField',
            Label : 'Phone',
            Value : pPhone,
        },
        {
            $Type : 'UI.DataField',
            Value : pCity,
            Label : 'City',
        },
        {
            $Type : 'UI.DataField',
            Value : Status,
            Label : 'Status',
        },
    ],
);

annotate service.Visits with @(
    UI.LineItem #Visits : [
        {
            $Type : 'UI.DataField',
            Value : vId,
            Label : 'ID',
        },
        {
            $Type : 'UI.DataField',
            Value : dId,
            Label : 'DoctorID',
        },
        {
            $Type : 'UI.DataField',
            Value : pId,
            Label : 'PatientID',
        },
        {
            $Type : 'UI.DataField',
            Value : vDate,
            Label : 'Date',
        },
        {
            $Type : 'UI.DataField',
            Value : price,
            Label : 'Price',
        },
    ]
);


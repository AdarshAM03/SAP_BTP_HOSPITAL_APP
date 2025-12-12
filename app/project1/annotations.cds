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
            Criticality : StstusCriticality,
            CriticalityRepresentation : #WithIcon,
        },
        {
            $Type : 'UI.DataField',
            Value : StstusCriticality,
            Label : 'StstusCriticality',
        },
    ],
    UI.SelectionFields : [
        pName,
    ],
    UI.SelectionPresentationVariant #table : {
        $Type : 'UI.SelectionPresentationVariantType',
        PresentationVariant : {
            $Type : 'UI.PresentationVariantType',
            Visualizations : [
                '@UI.LineItem',
            ],
            SortOrder : [
                {
                    $Type : 'Common.SortOrderType',
                    Property : pId,
                    Descending : false,
                },
            ],
        },
        SelectionVariant : {
            $Type : 'UI.SelectionVariantType',
            SelectOptions : [
            ],
        },
    },
    UI.SelectionPresentationVariant #table1 : {
        $Type : 'UI.SelectionPresentationVariantType',
        PresentationVariant : {
            $Type : 'UI.PresentationVariantType',
            Visualizations : [
                '@UI.LineItem',
            ],
        },
        SelectionVariant : {
            $Type : 'UI.SelectionVariantType',
            SelectOptions : [
            ],
        },
    },
    UI.HeaderInfo : {
        TypeName : 'PatientDetails',
        TypeNamePlural : 'PatientDetails',
    },
    UI.DataPoint #pAge : {
        Value : pAge,
        Visualization : #Progress,
        TargetValue : 100,
    },
    UI.DataPoint #pAge1 : {
        Value : pAge,
        Visualization : #Progress,
        TargetValue : 100,
    },
    UI.DataPoint #pAge2 : {
        Value : pAge,
        Visualization : #Progress,
        TargetValue : 52,
        Criticality : pAge,
    },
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

annotate service.Patients with {
    pName @(
        Common.Label : 'Name Search',
        )
};

annotate service.Patients with {
    pAge @(
        Common.Label : 'Age',
        )
};


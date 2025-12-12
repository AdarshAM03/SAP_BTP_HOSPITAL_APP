namespace db;

entity Doctors {
    key dId : Integer;
    dName : String;
    specialization : String;
    dPhone : String;
    doctorTovisits:Composition of many Visits on doctorTovisits.visitsTodoctor=$self;
}

entity Patients{
   // @Core.Computed:true
    key pId : String @title:'PatientID' @readonly;
    pName : String;
    pAge : Integer;
    pPhone : String;
    pCity : String;
    Status:String @default : 'unverified';
    StstusCriticality:Integer;
    patientsTovisits : Composition of many Visits on patientsTovisits.visitsTopatients = $self;
}

entity Visits{
    key vId : Integer @title:'visitorID';
    key dId : Integer @title:'DoctorID';
    key pId : String @title:'PatientID'@readonly;
    vDate : Date;
    price : Integer;
    visitsTodoctor : Association to one Doctors on visitsTodoctor.dId = dId;
    visitsTopatients : Association to one Patients on visitsTopatients.pId = pId;
}
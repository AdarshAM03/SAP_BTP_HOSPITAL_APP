using { db } from '../db/schema';

service MyService {

    entity Doctors as projection on db.Doctors;
    @odata.draft.enabled
    entity Patients as projection on db.Patients;
    entity Visits as projection on db.Visits;
    
    function total(pId : Integer) returns Integer;
    function createPatient(name : String,age:Integer,phone:Integer) returns Integer;
    function createPatientDraft(name : String,age:Integer,phone:Integer) returns Integer;
    action createPatientDraft1(name : String,age:Integer,phone:Integer) returns Integer;

}

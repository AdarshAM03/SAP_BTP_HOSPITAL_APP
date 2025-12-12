const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {

    const { Patients } = this.entities;

    this.on('createPatient', async (req) => {
        debugger
        const { name, age, phone } = req.data;
        const id = "peol" + Date.now();


        await INSERT.into(Patients).entries({
            pId: id,
            pName: name,
            pAge: age,
            pPhone: phone,
            pCity: "",
            Status: "unverified"
        });


        return id;
    });
    this.on('createPatientDraft1', async (req) => {
        debugger
        const { name, age, phone } = req.data;
        const id = "peol" + Date.now();
        const { uuid } = cds.utils;
        const Draft = uuid();
        await INSERT.into(Patients.drafts).entries({
            pId: id,
            pName: name,
            pAge: age,
            pPhone: phone,
            pCity: "",
            Status: "unverified",
            DraftAdministrativeData_DraftUUID : Draft
        });
         await INSERT.into('DRAFT.DraftAdministrativeData').entries({
            DraftUUID: Draft,
            CreationDateTime: new Date().toISOString(),
            CreatedByUser: req.user.id,
            LastChangedDateTime: new Date().toISOString(),
            LastChangedByUser: req.user.id,
            InProcessByUser: req.user.id,
            DraftIsCreatedByMe: true,
            DraftIsProcessedByMe: true
        });
    });

    this.on('total', async (req) => {
        debugger;

        const  pId  = String(req.data.pId);
        const result = await SELECT('Visits').where({ pId: pId });

        let sum = 0;
        for (let res of result) {
            let val = res.price
            sum += val
        }

        console.log("Total =:", sum);
        return { Total: sum };
    });

    this.before('CREATE', Patients.drafts, (req) => {
        const random = Math.floor(1000 + Math.random() * 9000);
        req.data.pId = `peol${random}`
    });


    this.before("CREATE", Patients, (req) => {
        debugger
        //  const random4 = Math.floor(1000 + Math.random() * 9000);
        if (!req.data.pName || req.data.pName.length < 4) {
            req.error(400, "Patient name length should be greater than 4");
        }

        if (!req.data.pPhone
            || req.data.pPhone.length !== 10) {
            req.error(400, "Patient Phone number length should be 10 digits");
        }
        //  req.data.pId = `peol${random4}`
       // req.data.pName = "Adarsh"
    });


    this.after("CREATE", Patients, (data, req) => {
        debugger
        req.info(200, `Patient ${data.pName} created successfully`);
    });


    this.before("READ", Patients, (req) => {
        
        console.log("Welcome! Fetching patient records...");
    });


    this.on("READ", Patients, async (req) => {
        const db = await cds.connect.to("db");
        return db.run(req.query);
    });

    this.after("READ",Patients,(data)=>{
    //     debugger
    //     const patients = Array.isArray(data) ? data : [data];

    // for (const p of patients) {
    //   if (p.pPhone) {
        
    //     p.pPhone = p.pPhone.replace(/\d(?=\d{4})/g, '*');
    //   }
    // }
    })

    this.after("UPDATE", Patients, (data, req) => {
        debugger
        req.info(200, `Patient ${data.pName} Edited successfully`);
    });
});

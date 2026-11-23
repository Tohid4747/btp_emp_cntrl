const cds = require('@sap/cds');
const { message } = require('@sap/cds/lib/log/cds-error');
const { target } = require('@sap/cds/lib/ql/cds.ql-infer');


module.exports = cds.service.impl(srv => {


    //ABAP  
    //CLASS
    //Three diffrent TYPES OF EVENT HANDLER 

    //1.  prexit -      before actual method     -before handler
    //2.  postexit-     before actual method      -after handler
    //3.   overrideExit -                         -	Implements or handles an operation


    srv.before('READ', 'OutputData', (req) => {//CREATE- validation //READ- authorization(before)
        console.log('BEFORE HANDLER')
    });


    srv.on('READ', 'OutputData', (req, next) => {//Used for --> Actual Data operation
        if (1 == 1) {
            console.log('On Handler');
            return [];
        }
        else {
            return next();//default execution path will continue 
        }
    });

    srv.after('READ', 'OutputData', (data, req) => {// Create/update/delete (AFTER -post update Activity )
        console.log('AFTER HANDLER')
    });


    //Custom message/Validation for agenda req

    srv.before('CREATE', 'Assesments', (req) => {
        if (req.data.StartDate > req.data.EndDate) {
            req.error({
                code: 501,
                message: 'End Date cannot be earlier than Start Date',
                target: 'in/EndDate'//specifies the the location for what the error is
            });
        }

        if (req.data.DueDate < req.data.StartDate) {
            req.error({
                code: 501,
                message: 'Due Date cannot be Earlier than Start Date',
                target: 'in/EndDate'
            });
        }
        //Now Add the correct Id to my agenda
        req.data.AgendaId = 'Agenda01';
    });

    //Custom HANDLER FOR READ-  after to get the vitual field info

    srv.after('READ', 'Assesments', (data, req) => {

        console.log(data);

        //Manipulate the data
        data.forEach(item => {
            //write some logic to calculte the Status for this Item
            let ls_status_info= _CalculateStatus(item);
            item.overallStatus=ls_status_info.overallStatus;
            item.overallStatusCriticality=ls_status_info.overallStatusCriticality;
        });


         console.log(data);
    });


});

function _CalculateStatus(data){
   
}
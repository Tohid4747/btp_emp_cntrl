namespace btp.c;

//table-entity
//view--entity+cds.persistence.exists
//STRUCTURE ?


//ABAP--> SAGW/ CDS/RAP...
//ODATA SERVICE --> COMBINATION OF DATA VIA CUSTOM LOGIC- standard get function Module-- custom code --struture with the life


using {cuid} from '@sap/cds/common';


entity Assesments : cuid {
    AgendaId                         : String(30);
    Agenda                           : String(50) @mandatory;
    StartDate                        : Date       @mandatory;
    EndDate                          : Date       @mandatory;
    DueDate                          : Date       @mandatory;
    DaysPlanned                      : Integer    @assert.range: [
        7,
        21
    ];

    virtual overallStatus            : String(50); //Vitual Element : calculated by custom logic
    virtual overallStatusCriticality : Integer;
    IsObsolete                       : Boolean;
    ReasonComment                    : String(50);
}

@cds.persistence.skip
entity OUTPUT_DATA {
    key ID      : String(36);
        COLUMN1 : String(255);
        COLUMN2 : String(255);
        COLUMN3 : String(255);


}

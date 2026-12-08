import txt from "../data/txt-questions.json";
import { facts4 } from "../data/facts4";
import { facts5 } from "../data/facts5";
import { facts6 } from "../data/facts6";
import { facts5extra } from "../data/facts5-extra";
import type { Question, QuestionType } from "./types";

const files = {
  4:"Ch04-Software-Testing-Integration-Level.pdf",
  5:"Ch05-Software-Testing-Component-Level.pdf",
  6:"Ch06-Maintenance-and-Reengineering.pdf"
} as const;
const facts = [...facts4.map(x=>[4,...x] as const), ...facts5.map(x=>[5,...x] as const), ...facts5extra.map(x=>[5,...x] as const), ...facts6.map(x=>[6,...x] as const)];
const pdfQuestions: Question[] = facts.flatMap((f,index) => {
  const [chapter,topic,prompt,answer,wrong,explanation,reference] = f as readonly [4|5|6,string,string,string,string,string,string];
  const id = String(index+1).padStart(3,"0");
  const choices = [{id:"a",text:answer},...wrong.split("|").map((text,i)=>({id:String.fromCharCode(98+i),text}))];
  const aliases:Record<string,string[]>={"Continuous Integration":["CI"],"Boundary Value Analysis":["BVA"],"Independent Test Group":["ITG"],"Cyclomatic calculation: edges and nodes":["V(G) = E - N + 2","E - N + 2"],"Cyclomatic calculation: predicates":["V(G) = P + 1","P + 1"]};
  const base = (suffix:string,type:QuestionType,text:string,correct:string,options?:Question["choices"],choiceId?:string,detail=explanation):Question => ({
    id:"PDF-"+id+"-"+suffix,conceptId:"pdf-concept-"+id,chapter,topic,type,prompt:text,choices:options,
    correctChoiceId:choiceId,correctAnswer:correct,acceptedAnswers:[correct,...(aliases[topic]||[])],explanation:detail,difficulty:index%4===0?"hard":index%3===0?"medium":"easy",
    source:"PDF",sourceFile:files[chapter],reference
  });
  const isTrue=index%2===0;const tfClaim=isTrue?answer:wrong.split("|")[0];
  const tfPrompt="True or false: The lecture associates "+tfClaim+" with this description: "+explanation;
  return [
    base("MC","mc",prompt,answer,choices,"a"),
    base("ID","identification","Identify the concept described: "+explanation,answer),
    base("TF","true-false",tfPrompt,isTrue?"True":"False",[{id:"true",text:"True"},{id:"false",text:"False"}],isTrue?"true":"false",isTrue?explanation:"This description belongs to "+answer+", not "+tfClaim+". "+explanation)
  ];
});
const originalDetails:Record<number,[string,string]> = {
1:["Validation testing","Validation checks that the final integrated system satisfies user-visible requirements and acceptance criteria."],2:["Top-down integration","Top-down integration begins at the main control module and moves downward, using stubs for missing lower modules."],3:["Integration testing","Integration testing checks that unit-tested components interact correctly in the assembled software structure."],4:["Scenario-based testing","Scenario-based test design is driven by use cases and user interactions."],5:["Fault-based testing","Fault-based tests are designed to uncover plausible faults, including incorrect operations and message passing."],6:["Stubs","Stubs simulate lower-level modules that are not yet available during top-down integration."],7:["Regression testing","Regression testing reruns earlier tests to ensure changes have not broken existing functionality."],8:["Drivers","Drivers simulate higher-level modules and coordinate input and output during bottom-up testing."],9:["Thread-based testing","Thread-based testing follows the classes needed for one complete event or user interaction."],10:["Black-box testing","Black-box testing checks specified behavior through inputs and outputs without relying on internal code knowledge."],11:["Continuous Integration","Continuous Integration merges code frequently and triggers automated builds and tests to expose integration errors early."],12:["White-box testing","White-box testing derives cases from internal structure, branches, loops, and data flow."],13:["Smoke testing","Smoke testing quickly checks a new build?s basic stability and catches showstopper errors."],14:["Bottom-up integration","Bottom-up integration starts with atomic low-level modules, then builds and tests functional clusters upward."],15:["Use-based testing","Use-based testing starts with independent classes, then tests dependent classes in dependency order."],16:["Unit testing","Unit testing checks an individual software component before it is integrated with other components."],17:["Black-box testing","Black-box testing checks inputs and outputs without examining internal code."],18:["Software testing","Testing is used to identify errors in software and assess whether it behaves as intended."],19:["Verification","Verification checks whether software correctly implements a specified function."],20:["Regression testing","Regression testing checks that a software change has not broken existing behavior."],21:["Class testing","Class testing is the object-oriented equivalent of conventional unit testing."],22:["Boundary Value Analysis","BVA selects tests at and near input boundaries, where errors are likely."],23:["Independent Test Group","An ITG provides an independent testing perspective to reduce the risks of builders testing their own work."],24:["Debugging","Debugging removes defects after they have been detected through testing or use."],25:["Fault isolation","Fault isolation locates the exact code responsible for a failure before correction."],26:["Test case design","Test cases should be prepared before component code and cover interfaces, local data, independent paths, and boundaries."],27:["Cyclomatic complexity","Cyclomatic complexity is computed using V(G)=E?N+2; E is edges and N is nodes."],28:["Validation","Validation checks whether the built software is traceable to customer requirements."],29:["Testing progression","The testing spiral moves outward from unit to integration to validation and then system testing."],30:["White-box testing","White-box testing examines internal structure and logic, including independent paths and decisions."],31:["Inventory analysis","Inventory analysis records application characteristics and prioritizes candidates for reengineering."],32:["Document restructuring","Document-when-touched updates documentation when a system part is changed, useful when resources are limited."],33:["BPR drivers","BPR business definition considers cost reduction, time reduction, quality improvement, and personnel development and empowerment."],34:["BPR principles","BPR calls for capturing data once at its source and organizing work around outcomes."],35:["Reverse engineering","Reverse engineering restructures dirty source into clean source while recovering abstractions."],36:["Forward engineering","The lecture estimates maintenance of one source line may cost 20 to 40 times its initial development cost."],37:["Defect support records","Support staff benefit from records of previously encountered defects, their causes, and cures."],38:["Software supportability","Supportability is the capability to support a software system through its whole product life."],39:["BPR sequence","The BPR cycle moves from business definition to process identification, evaluation, design, prototyping, and refinement/instantiation."],40:["Process specification and design","This BPR activity prepares use cases for processes selected for redesign."],41:["Code restructuring","Code restructuring analyzes source, improves poorly designed segments, and checks structured-programming violations."],42:["Forward engineering","An existing prototype can improve development productivity during forward engineering."],43:["Maintainable software","Maintainable software uses effective modularity, understandable patterns, and consistent coding standards."],44:["Reverse engineering","Abstraction extraction examines processing, interface, and database aspects of a system."],45:["Data restructuring","Weak data structures such as flat files may be replaced by a relational approach when it simplifies processing."]
};
const originals: Question[] = txt.map(q=>({
  id:q.id,conceptId:"txt-concept-"+q.sourceNumber,chapter:q.chapter as 4|5|6,
  topic:originalDetails[q.sourceNumber][0],type:"mc",prompt:q.prompt,choices:q.choices,correctChoiceId:q.correctChoiceId,correctAnswer:q.correctAnswer,
  acceptedAnswers:[q.correctAnswer],explanation:originalDetails[q.sourceNumber][1],
  difficulty:"medium",source:"TXT",sourceFile:"Software_Engineering_Questions_and_Answers.txt",reference:q.reference,originalNumber:q.sourceNumber
}));
const idPrompts:Record<number,string> = {
  1:"What testing confirms that the final integrated software meets user-visible requirements?",
  2:"Name the integration strategy that begins at the main control module and moves downward.",
  3:"What testing level checks that combined components work together correctly?",
  4:"Scenario-based testing is driven by which user-centered artifacts and activities?",
  5:"What testing approach designs tests to uncover plausible faults?",
  6:"What temporary module simulates a missing lower-level component in top-down integration?",
  7:"What is the name for rerunning prior tests after a software change?",
  8:"What temporary module coordinates input and output in bottom-up integration?",
  9:"Name the OO strategy that tests one complete system event at a time.",
  10:"Which testing technique checks specified functions through inputs and outputs?",
  11:"Name the practice of merging code frequently and triggering builds and tests.",
  12:"Which testing technique examines internal software workings?",
  13:"What quick test checks a new build's basic stability?",
  14:"Which integration strategy starts with low-level components?",
  15:"Name the OO integration strategy that begins with independent classes.",
  16:"Which testing level focuses on individual components?",
  18:"What is the primary purpose of software testing?",
  19:"What testing activity checks that software correctly implements a specified function?",
  21:"What is the OO equivalent of conventional unit testing?",
  22:"Which black-box technique tests values at and near input boundaries?",
  23:"What does ITG stand for?",
  24:"What is the process of removing defects after detection called?",
  25:"Which debugging activity locates the exact code responsible for a defect?",
  26:"What should be prepared before executing code during testing?",
  27:"State the cyclomatic-complexity formula that uses edges and nodes.",
  28:"Which testing activity checks traceability to customer requirements?",
  30:"Which testing technique examines internal structure and logic?",
  31:"What software reengineering activity analyzes and prioritizes applications as candidates?",
  32:"Name the documentation approach that updates documents when a system part is touched.",
  33:"Which BPR driver focuses on lowering expenses?",
  35:"What source-code form results after dirty code is restructured?",
  36:"How many times may maintaining a source line cost compared with its initial development?",
  38:"What is the capability of supporting software through its product life called?",
  39:"Which BPR phase immediately follows business definition?",
  40:"During which BPR phase are use cases prepared for redesigned processes?",
  41:"What activity restructures poorly designed code and structured-programming violations?",
  42:"What existing artifact can raise productivity during forward engineering?",
  43:"Which structural property is characteristic of maintainable software?",
  44:"Which three areas are examined when extracting abstractions?",

};
const idAnswerOverrides:Record<number,string>={1:"Validation testing",3:"Integration testing",9:"Thread-based testing",11:"Continuous Integration",22:"Boundary Value Analysis",23:"Independent Test Group",41:"Code restructuring"};
const idAliases:Record<number,string[]>={11:["CI"],22:["BVA"],23:["ITG"],27:["E - N + 2"]};
const idVariants:Question[] = txt.filter(q=>idPrompts[q.sourceNumber]).map(q=>({
  id:q.id+"-ID",conceptId:"txt-concept-"+q.sourceNumber,chapter:q.chapter as 4|5|6,
  topic:originalDetails[q.sourceNumber][0],
  type:"identification",prompt:idPrompts[q.sourceNumber],correctAnswer:idAnswerOverrides[q.sourceNumber]||q.correctAnswer,
  acceptedAnswers:Array.from(new Set([idAnswerOverrides[q.sourceNumber]||q.correctAnswer,...(idAliases[q.sourceNumber]||[]),q.choices.find(x=>x.id===q.correctChoiceId)?.text||q.correctAnswer])),
  explanation:originalDetails[q.sourceNumber][1],difficulty:"medium",
  source:"TXT",sourceFile:"Software_Engineering_Questions_and_Answers.txt",reference:q.reference,originalNumber:q.sourceNumber
}));
export const questionBank:Question[]=[...originals,...idVariants,...pdfQuestions];
export const questionCounts={
  total:questionBank.length,supplied:originals.length,pdfGenerated:pdfQuestions.length,txtIdentification:idVariants.length,
  byChapter:{4:questionBank.filter(q=>q.chapter===4).length,5:questionBank.filter(q=>q.chapter===5).length,6:questionBank.filter(q=>q.chapter===6).length}
};
export function validateQuestionBank() {
  const ids=new Set<string>();
  for(const q of questionBank){
    if(ids.has(q.id)) throw new Error("Duplicate ID "+q.id); ids.add(q.id);
    if(!q.prompt||!q.correctAnswer||!q.explanation||!q.reference) throw new Error("Incomplete "+q.id);
    if((q.type==="mc"||q.type==="true-false")&&(!q.choices||q.choices.length!==(q.type==="mc"?4:2)||!q.choices.some(c=>c.id===q.correctChoiceId&&c.text===q.correctAnswer))) throw new Error("Bad choices "+q.id);
    if(q.type==="identification"&&!q.acceptedAnswers.length) throw new Error("No accepted answer "+q.id);
  }
  if(originals.length!==45||pdfQuestions.length<200) throw new Error("Question totals insufficient");
  return {total:questionBank.length,supplied:originals.length,pdfGenerated:pdfQuestions.length,uniqueIds:ids.size};
}




export const questionBankValidation=validateQuestionBank();

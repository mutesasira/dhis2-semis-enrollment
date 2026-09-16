import { format } from "date-fns";
import { VariablesTypes } from "dhis2-semis-types";
import { capitalizeString } from "dhis2-semis-functions";
import { applyBranding } from "dhis2-semis-components";

const staticForm = () => {
  return {
    registeringSchool: {
      required: true,
      name: "registerschoolstaticform",
      labelName: "Registering School",
      valueType: "TEXT",
      options: undefined,
      disabled: true,
      pattern: "",
      visible: true,
      description: "Registering School",
      searchable: false,
      error: false,
      programStage: "",
      content: "",
      id: "registerschoolstaticform",
      displayName: "Registering School",
      header: "Registering School",
      type: VariablesTypes.DataElement,
      assignedValue: undefined
    },
    enrollmentDate: {
      required: true,
      name: "enrollment_date",
      labelName: "Enrollment date",
      valueType: "DATE",
      options: undefined,
      disabled: false,
      pattern: "",
      visible: true,
      description: "Enrollment date",
      searchable: false,
      error: false,
      programStage: "",
      content: "",
      id: "enrollment_date",
      displayName: "Enrollment date",
      header: "Enrollment date",
      type: VariablesTypes.DataElement,
      assignedValue: format(new Date(), "yyyy-MM-dd")
    }
  }
}

function formFields({ formFieldsData, sectionName, branding }: { formFieldsData: any[], sectionName: string, branding?: any }) {

  const [enrollmentDetails = [], studentsProfile = [], socioEconomicDetails = []] = formFieldsData;
  const sectionTitle = applyBranding(capitalizeString(sectionName), branding);

  return [
    {
      name: applyBranding("Enrollment Details", branding),
      description: applyBranding("Details related to the enrollment process", branding),
      visible: true,
      fields: [
        staticForm().registeringSchool,
        ...enrollmentDetails,
        staticForm().enrollmentDate
      ]
    },
    {
      name: applyBranding(`${sectionTitle} Profile`, branding),
      description: applyBranding(`${sectionTitle} personal details`, branding),
      visible: true,
      fields: [
        ...studentsProfile
      ]
    },
    {
      name: applyBranding("Socio-economic Details", branding),
      description: applyBranding(`Details about the ${sectionTitle} socio-economic status`, branding),
      visible: Boolean(socioEconomicDetails.length),
      fields: [
        ...socioEconomicDetails
      ]
    }
  ];
}

export { formFields, staticForm };

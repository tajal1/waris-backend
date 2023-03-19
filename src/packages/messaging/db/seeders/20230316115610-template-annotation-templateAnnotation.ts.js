const templates = [
    {
        id: 1,
        agencyId: 1,
        name: 'string',
        tag: 'registration-page-link',
        isDefault: true,
        status: 'active',
        msgTitle: 'Waris Registration for @{email}',
        msgBody: 'Hi, Welcome to Waris.\nYour Registration link is Here\n@{registrationLink}',
        authorAgentAccountAgencyId: 1,
        lastUpdateAgentAccountAgencyId: 1
    },
    {
        id: 2,
        agencyId: 1,
        name: 'string',
        tag: 'already-registered',
        isDefault: true,
        status: 'active',
        msgTitle: 'Waris Registration for @{email}',
        msgBody: 'Hi, Your are already Registered.',
        authorAgentAccountAgencyId: 1,
        lastUpdateAgentAccountAgencyId: 1
    }
]
const annotations = [
    {
        id: 1,
        placeholder: '@{registrationLink}',
        variable: 'registrationLink',
        partnerAccountAgencyId: 1
    },

    {
        id: 2,
        placeholder: '@{email}',
        variable: 'email',
        partnerAccountAgencyId: 1
    }
]
const templateAnnotations = [
    {
        id: 1,
        templateId: 1,
        annotationId: 1
    },
    {
        id: 2,
        templateId: 1,
        annotationId: 2
    },
    {
        id: 3,
        templateId: 2,
        annotationId: 2
    }
]

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.bulkInsert('Templates', templates, {})
        await queryInterface.bulkInsert('Annotations', annotations, {})
        await queryInterface.bulkInsert('TemplateAnnotations', templateAnnotations, {})
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete('Templates', null, {})
        await queryInterface.bulkDelete('Annotations', null, {})
        await queryInterface.bulkDelete('TemplateAnnotations', null, {})
    }
}

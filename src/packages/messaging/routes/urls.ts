export const messageRecipientGroups = {
    GET_MESSAGERECIPIENTGROUP: '/api/message_recipient_groups/:id',
    PUT_MESSAGERECIPIENTGROUP: '/api/message_recipient_groups/:id',
    POST_MESSAGERECIPIENTGROUP: '/api/message_recipient_groups',
    PATCH_MESSAGERECIPIENTGROUP: '/api/message_recipient_groups/:id',
    DELETE_MESSAGERECIPIENTGROUP: '/api/message_recipient_groups/:id',
    GET_MESSAGERECIPIENTGROUPS: '/api/message_recipient_groups'
}
export const threads = {
    GET_THREAD: '/api/threads/:id',
    PUT_THREAD: '/api/threads/:id',
    POST_THREAD: '/api/threads',
    PATCH_THREAD: '/api/threads/:id',
    DELETE_THREAD: '/api/threads/:id',
    GET_THREADS: '/api/threads'
}
export const threadUsers = {
    GET_THREADUSER: '/api/threads/:threadId/users/:id',
    PUT_THREADUSER: '/api/threads/:threadId/users/:id',
    POST_THREADUSER: '/api/threads/:threadId/users',
    PATCH_THREADUSER: '/api/threads/:threadId/users/:id',
    DELETE_THREADUSER: '/api/threads/:threadId/users/:id',
    GET_THREADUSERS: '/api/threads/:threadId/users'
}
export const threadDrafts = {
    GET_THREADDRAFT: '/api/threads/:threadId/drafts/:id',
    PUT_THREADDRAFT: '/api/threads/:threadId/drafts/:id',
    POST_THREADDRAFT: '/api/threads/:threadId/drafts',
    PATCH_THREADDRAFT: '/api/threads/:threadId/drafts/:id',
    DELETE_THREADDRAFT: '/api/threads/:threadId/drafts/:id',
    GET_THREADDRAFTS: '/api/threads/:threadId/drafts'
}
export const threadDraftAttachments = {
    GET_THREADDRAFTATTACHMENT: '/api/thread_drafts/:threadDraftId/attachments/:id',
    PUT_THREADDRAFTATTACHMENT: '/api/thread_drafts/:threadDraftId/attachments/:id',
    POST_THREADDRAFTATTACHMENT: '/api/thread_drafts/:threadDraftId/attachments',
    PATCH_THREADDRAFTATTACHMENT: '/api/thread_drafts/:threadDraftId/attachments/:id',
    DELETE_THREADDRAFTATTACHMENT: '/api/thread_drafts/:threadDraftId/attachments/:id',
    GET_THREADDRAFTATTACHMENTS: '/api/thread_drafts/:threadDraftId/attachments'
}
export const threadMessages = {
    GET_THREADMESSAGE: '/api/threads/:threadId/messages/:id',
    PUT_THREADMESSAGE: '/api/threads/:threadId/messages/:id',
    POST_THREADMESSAGE: '/api/threads/:threadId/messages',
    PATCH_THREADMESSAGE: '/api/threads/:threadId/messages/:id',
    DELETE_THREADMESSAGE: '/api/threads/:threadId/messages/:id',
    GET_THREADMESSAGES: '/api/threads/:threadId/messages'
}
export const threadMessageAttachments = {
    GET_THREADMESSAGEATTACHMENT: '/api/thread_messages/:threadMessageId/attachments/:id',
    PUT_THREADMESSAGEATTACHMENT: '/api/thread_messages/:threadMessageId/attachments/:id',
    POST_THREADMESSAGEATTACHMENT: '/api/thread_messages/:threadMessageId/attachments',
    PATCH_THREADMESSAGEATTACHMENT: '/api/thread_messages/:threadMessageId/attachments/:id',
    DELETE_THREADMESSAGEATTACHMENT: '/api/thread_messages/:threadMessageId/attachments/:id',
    GET_THREADMESSAGEATTACHMENTS: '/api/thread_messages/:threadMessageId/attachments'
}
export const threadMessageReadStatuses = {
    GET_THREADMESSAGEREADSTATUS: '/api/thread_messages/:threadMessageId/read_statuses/:id',
    PUT_THREADMESSAGEREADSTATUS: '/api/thread_messages/:threadMessageId/read_statuses/:id',
    POST_THREADMESSAGEREADSTATUS: '/api/thread_messages/:threadMessageId/read_statuses',
    PATCH_THREADMESSAGEREADSTATUS: '/api/thread_messages/:threadMessageId/read_statuses/:id',
    DELETE_THREADMESSAGEREADSTATUS: '/api/thread_messages/:threadMessageId/read_statuses/:id',
    GET_THREADMESSAGEREADSTATUSES: '/api/thread_messages/:threadMessageId/read_statuses'
}
export const threadMessageNotifications = {
    GET_THREADMESSAGENOTIFICATION: '/api/thread_messages/:threadMessageId/notifications/:id',
    PUT_THREADMESSAGENOTIFICATION: '/api/thread_messages/:threadMessageId/notifications/:id',
    POST_THREADMESSAGENOTIFICATION: '/api/thread_messages/:threadMessageId/notifications',
    PATCH_THREADMESSAGENOTIFICATION: '/api/thread_messages/:threadMessageId/notifications/:id',
    DELETE_THREADMESSAGENOTIFICATION: '/api/thread_messages/:threadMessageId/notifications/:id',
    GET_THREADMESSAGENOTIFICATIONS: '/api/thread_messages/:threadMessageId/notifications'
}
export const templateAnnotations = {
    GET_TEMPLATEANNOTATION: '/api/templates/:templateId/annotations/:id',
    PUT_TEMPLATEANNOTATION: '/api/templates/:templateId/annotations/:id',
    POST_TEMPLATEANNOTATION: '/api/templates/:templateId/annotations',
    PATCH_TEMPLATEANNOTATION: '/api/templates/:templateId/annotations/:id',
    DELETE_TEMPLATEANNOTATION: '/api/templates/:templateId/annotations/:id',
    GET_TEMPLATEANNOTATIONS: '/api/templates/:templateId/annotations'
}
export const templates = {
    GET_TEMPLATE: '/api/templates/:id',
    PUT_TEMPLATE: '/api/templates/:id',
    POST_TEMPLATE: '/api/templates',
    PATCH_TEMPLATE: '/api/templates/:id',
    DELETE_TEMPLATE: '/api/templates/:id',
    GET_TEMPLATES: '/api/templates'
}
export const templateAccessRoles = {
    GET_TEMPLATEACCESSROLE: '/api/templates/:templateId/access_roles/:id',
    PUT_TEMPLATEACCESSROLE: '/api/templates/:templateId/access_roles/:id',
    POST_TEMPLATEACCESSROLE: '/api/templates/:templateId/access_roles',
    PATCH_TEMPLATEACCESSROLE: '/api/templates/:templateId/access_roles/:id',
    DELETE_TEMPLATEACCESSROLE: '/api/templates/:templateId/access_roles/:id',
    GET_TEMPLATEACCESSROLES: '/api/templates/:templateId/access_roles'
}
export const annotations = {
    GET_ANNOTATION: '/api/annotations/:id',
    PUT_ANNOTATION: '/api/annotations/:id',
    POST_ANNOTATION: '/api/annotations',
    PATCH_ANNOTATION: '/api/annotations/:id',
    DELETE_ANNOTATION: '/api/annotations/:id',
    GET_ANNOTATIONS: '/api/annotations'
}
export const messageTemplates = {
    GET_MESSAGETEMPLATE: '/api/message_templates/:id',
    PUT_MESSAGETEMPLATE: '/api/message_templates/:id',
    POST_MESSAGETEMPLATE: '/api/message_templates',
    PATCH_MESSAGETEMPLATE: '/api/message_templates/:id',
    DELETE_MESSAGETEMPLATE: '/api/message_templates/:id',
    GET_MESSAGETEMPLATES: '/api/message_templates'
}
export const messageTemplateAccessRoles = {
    GET_MESSAGETEMPLATEACCESSROLE: '/api/message_templates/:messageTemplateId/access_roles/:id',
    PUT_MESSAGETEMPLATEACCESSROLE: '/api/message_templates/:messageTemplateId/access_roles/:id',
    POST_MESSAGETEMPLATEACCESSROLE: '/api/message_templates/:messageTemplateId/access_roles',
    PATCH_MESSAGETEMPLATEACCESSROLE: '/api/message_templates/:messageTemplateId/access_roles/:id',
    DELETE_MESSAGETEMPLATEACCESSROLE: '/api/message_templates/:messageTemplateId/access_roles/:id',
    GET_MESSAGETEMPLATEACCESSROLES: '/api/message_templates/:messageTemplateId/access_roles'
}

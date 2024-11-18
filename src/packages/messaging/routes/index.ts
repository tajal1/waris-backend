import { NodeServer } from 'lib-node-server'
const nodeServer = NodeServer.server()

import messageRecipientGroupsRouter from './api/messageRecipientGroups'
import messageRecipientGroupsValidationRouter from '../validation/routes/messageRecipientGroups'
import threadsRouter from './api/threads'
import threadsValidationRouter from '../validation/routes/threads'
import threadUsersRouter from './api/threadUsers'
import threadUsersValidationRouter from '../validation/routes/threadUsers'
import threadDraftsRouter from './api/threadDrafts'
import threadDraftsValidationRouter from '../validation/routes/threadDrafts'
import threadDraftAttachmentsRouter from './api/threadDraftAttachments'
import threadDraftAttachmentsValidationRouter from '../validation/routes/threadDraftAttachments'
import threadMessagesRouter from './api/threadMessages'
import threadMessagesValidationRouter from '../validation/routes/threadMessages'
import threadMessageAttachmentsRouter from './api/threadMessageAttachments'
import threadMessageAttachmentsValidationRouter from '../validation/routes/threadMessageAttachments'
import threadMessageReadStatusesRouter from './api/threadMessageReadStatuses'
import threadMessageReadStatusesValidationRouter from '../validation/routes/threadMessageReadStatuses'
import threadMessageNotificationsRouter from './api/threadMessageNotifications'
import threadMessageNotificationsValidationRouter from '../validation/routes/threadMessageNotifications'
import templateAnnotationsRouter from './api/templateAnnotations'
import templateAnnotationsValidationRouter from '../validation/routes/templateAnnotations'
import templatesRouter from './api/templates'
import templatesValidationRouter from '../validation/routes/templates'
import templateAccessRolesRouter from './api/templateAccessRoles'
import templateAccessRolesValidationRouter from '../validation/routes/templateAccessRoles'
import annotationsRouter from './api/annotations'
import annotationsValidationRouter from '../validation/routes/annotations'
import messageTemplatesRouter from './api/messageTemplates'
import messageTemplatesValidationRouter from '../validation/routes/messageTemplates'
import messageTemplateAccessRolesRouter from './api/messageTemplateAccessRoles'
import messageTemplateAccessRolesValidationRouter from '../validation/routes/messageTemplateAccessRoles'
// add new route

nodeServer.use(messageRecipientGroupsValidationRouter)
nodeServer.use(messageRecipientGroupsRouter)
nodeServer.use(threadsValidationRouter)
nodeServer.use(threadsRouter)
nodeServer.use(threadUsersValidationRouter)
nodeServer.use(threadUsersRouter)
nodeServer.use(threadDraftsValidationRouter)
nodeServer.use(threadDraftsRouter)
nodeServer.use(threadDraftAttachmentsValidationRouter)
nodeServer.use(threadDraftAttachmentsRouter)
nodeServer.use(threadMessagesValidationRouter)
nodeServer.use(threadMessagesRouter)
nodeServer.use(threadMessageAttachmentsValidationRouter)
nodeServer.use(threadMessageAttachmentsRouter)
nodeServer.use(threadMessageReadStatusesValidationRouter)
nodeServer.use(threadMessageReadStatusesRouter)
nodeServer.use(threadMessageNotificationsValidationRouter)
nodeServer.use(threadMessageNotificationsRouter)
nodeServer.use(templateAnnotationsValidationRouter)
nodeServer.use(templateAnnotationsRouter)
nodeServer.use(templatesValidationRouter)
nodeServer.use(templatesRouter)
nodeServer.use(templateAccessRolesValidationRouter)
nodeServer.use(templateAccessRolesRouter)
nodeServer.use(annotationsValidationRouter)
nodeServer.use(annotationsRouter)
nodeServer.use(messageTemplatesValidationRouter)
nodeServer.use(messageTemplatesRouter)
nodeServer.use(messageTemplateAccessRolesValidationRouter)
nodeServer.use(messageTemplateAccessRolesRouter)
// use new route

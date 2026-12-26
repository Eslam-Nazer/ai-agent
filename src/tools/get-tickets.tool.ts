export const getTicketsDetails = {
  type: 'function' as const,
  name: 'get_ticket',
  description:
    'Get ticket details by ticket ID, use this when user ask about ticket details',
  strict: true,
  parameters: {
    type: 'object' as const,
    properties: {
      ticket_id: {
        type: 'integer',
        description: 'id of requested ticket',
      },
    },
    required: ['ticket_id'],
    additionalProperties: false,
  },
};

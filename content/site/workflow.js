const overnightWorkflow = {
  title: 'Alert to ticket to handover',
  steps: [
    {
      title: 'Alert',
      text: 'A monitor fires on a device in the MSP tenant. The alert stays attached to that device.',
    },
    {
      title: 'Ticket',
      text: 'The alert is matched to the customer, the check and any ticket already open. A second ticket is not opened for the same fault.',
    },
    {
      title: 'Approved remediation',
      text: 'If the runbook names the action, it is run and the result is written on the ticket. If it does not, the action is not taken.',
    },
    {
      title: 'Escalation',
      text: 'Work outside the runbook goes to the named contact, then the fallback. Both attempts stay on the ticket.',
    },
    {
      title: 'Handover',
      text: 'The receiving engineer sees the device, the checks, the owner and the next action. Ending the shift does not close the ticket.',
    },
  ],
};

module.exports = { overnightWorkflow };

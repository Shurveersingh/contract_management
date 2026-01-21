const VALID_TRANSITIONS = {
    CREATED: ['APPROVED', 'REVOKED'],
    APPROVED: ['SENT'],
    SENT: ['SIGNED', 'REVOKED'],
    SIGNED: ['LOCKED'],
    LOCKED: [],
    REVOKED: []
};

/**
 * Validates if a transition from currentStatus to newStatus is allowed.
 * @param {string} currentStatus 
 * @param {string} newStatus 
 * @returns {boolean} true if valid, throws error otherwise
 */
function validateTransition(currentStatus, newStatus) {
    if (!VALID_TRANSITIONS[currentStatus]) {
        throw new Error(`Invalid current status: ${currentStatus}`);
    }

    if (!VALID_TRANSITIONS[currentStatus].includes(newStatus)) {
        throw new Error(`Invalid transition from ${currentStatus} to ${newStatus}`);
    }

    return true;
}

module.exports = {
    validateTransition,
    VALID_TRANSITIONS
};

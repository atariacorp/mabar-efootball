/**
 * Participant Manager Module
 * Handles participant/team management
 * @module modules/participants
 */

class ParticipantManager {
  /**
   * Create participant from player
   * @param {Object} player - Player data
   * @param {string} club - Club/team assignment
   * @returns {Object} Participant object
   */
  static createParticipant(player, club) {
    return {
      id: this.generateParticipantId(),
      name: player.name || player,
      members: Array.isArray(player.members) ? player.members : [player],
      club,
      status: 'active',
      goals: 0,
      wins: 0,
      draws: 0,
      losses: 0,
      points: 0
    };
  }

  /**
   * Create tag team (2v2 partnership)
   * @param {string} player1 - First player
   * @param {string} player2 - Second player
   * @param {string} club - Club/team assignment
   * @returns {Object} Tag team participant
   */
  static createTagTeam(player1, player2, club) {
    return {
      id: this.generateParticipantId(),
      name: `${player1} & ${player2}`,
      members: [player1, player2],
      club,
      isTagTeam: true,
      status: 'active',
      goals: 0,
      wins: 0,
      draws: 0,
      losses: 0,
      points: 0
    };
  }

  /**
   * Generate random tag teams
   * @param {Array} players - List of players
   * @param {Array} clubs - List of clubs
   * @returns {Array} Tag teams with clubs
   */
  static generateTagTeams(players, clubs) {
    const shuffledPlayers = this.shuffle([...players]);
    const tagTeams = [];
    
    for (let i = 0; i < shuffledPlayers.length; i += 2) {
      if (i + 1 < shuffledPlayers.length) {
        const club = clubs[Math.floor(i / 2)];
        tagTeams.push(
          this.createTagTeam(shuffledPlayers[i], shuffledPlayers[i + 1], club)
        );
      }
    }
    
    return tagTeams;
  }

  /**
   * Update participant stats
   * @param {Object} participant - Participant to update
   * @param {Object} stats - Stats to add
   */
  static updateStats(participant, stats) {
    participant.goals += stats.goals || 0;
    participant.wins += stats.wins || 0;
    participant.draws += stats.draws || 0;
    participant.losses += stats.losses || 0;
    participant.points += stats.points || 0;
  }

  /**
   * Get participant by ID
   * @param {Array} participants - List of participants
   * @param {string} id - Participant ID
   * @returns {Object} Participant
   */
  static getById(participants, id) {
    return participants.find(p => p.id === id);
  }

  /**
   * Get participant by name
   * @param {Array} participants - List of participants
   * @param {string} name - Participant name
   * @returns {Object} Participant
   */
  static getByName(participants, name) {
    return participants.find(p => p.name === name);
  }

  /**
   * Search participants
   * @param {Array} participants - List of participants
   * @param {string} query - Search query
   * @returns {Array} Matching participants
   */
  static search(participants, query) {
    const lower = query.toLowerCase();
    return participants.filter(p => 
      p.name.toLowerCase().includes(lower) || 
      p.club.toLowerCase().includes(lower)
    );
  }

  /**
   * Sort participants by stat
   * @param {Array} participants - List of participants
   * @param {string} stat - Stat to sort by
   * @param {boolean} descending - Sort descending
   * @returns {Array} Sorted participants
   */
  static sortByStat(participants, stat = 'points', descending = true) {
    const sorted = [...participants];
    sorted.sort((a, b) => {
      const diff = b[stat] - a[stat];
      return descending ? diff : -diff;
    });
    return sorted;
  }

  /**
   * Generate unique participant ID
   * @returns {string} Participant ID
   */
  static generateParticipantId() {
    return `participant_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Fisher-Yates shuffle
   * @param {Array} arr - Array to shuffle
   * @returns {Array} Shuffled array
   */
  static shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
}

export { ParticipantManager };

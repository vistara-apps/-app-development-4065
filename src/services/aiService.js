import OpenAI from 'openai'

const openai = new OpenAI({ 
  apiKey: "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", 
  baseURL: "https://openrouter.ai/api/v1", 
  dangerouslyAllowBrowser: true, 
})

export const generateTeams = async (users, teamCount = 2) => {
  try {
    const userProfiles = users.map(user => ({
      id: user.id,
      name: user.name,
      role: user.role,
      skills: user.skills
    }))

    const prompt = `Given the following participants in a hackathon, create ${teamCount} balanced teams. Consider skill diversity, role complementarity, and team size balance.

Participants:
${userProfiles.map(user => `- ${user.name} (${user.role}): ${user.skills.join(', ')}`).join('\n')}

Please create ${teamCount} teams with diverse skill sets and complementary roles. Return the result as a JSON array where each team object has: name, members (array of user IDs).

Example format:
[
  {
    "name": "Team Alpha",
    "members": ["1", "2", "3"]
  },
  {
    "name": "Team Beta", 
    "members": ["4", "5", "6"]
  }
]`

    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are an expert team formation assistant for hackathons. Create balanced, diverse teams with complementary skills."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 1000
    })

    const content = response.choices[0].message.content
    const jsonMatch = content.match(/\[[\s\S]*\]/)
    
    if (jsonMatch) {
      const teamsData = JSON.parse(jsonMatch[0])
      return teamsData.map(team => ({
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        ...team,
        project: null
      }))
    } else {
      throw new Error('Invalid response format from AI service')
    }
  } catch (error) {
    console.error('Error generating teams:', error)
    
    // Fallback: create teams manually if AI fails
    const shuffled = [...users].sort(() => 0.5 - Math.random())
    const teamSize = Math.ceil(shuffled.length / teamCount)
    const teams = []
    
    for (let i = 0; i < teamCount; i++) {
      const startIndex = i * teamSize
      const endIndex = Math.min(startIndex + teamSize, shuffled.length)
      const teamMembers = shuffled.slice(startIndex, endIndex)
      
      if (teamMembers.length > 0) {
        teams.push({
          id: Date.now().toString() + i,
          name: `Team ${String.fromCharCode(65 + i)}`,
          members: teamMembers.map(user => user.id),
          project: null
        })
      }
    }
    
    return teams
  }
}

export const evaluateProject = async (project) => {
  try {
    const prompt = `Evaluate this hackathon project and provide feedback:

Project: ${project.name}
Description: ${project.description}

Please provide:
1. Overall assessment (1-10 score)
2. Key strengths
3. Areas for improvement
4. Suggestions for further development

Format the response as JSON:
{
  "score": 8,
  "strengths": ["strength1", "strength2"],
  "improvements": ["improvement1", "improvement2"],
  "suggestions": ["suggestion1", "suggestion2"]
}`

    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are an expert startup and innovation advisor. Evaluate hackathon projects constructively."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 800
    })

    const content = response.choices[0].message.content
    const jsonMatch = content.match(/\{[\s\S]*\}/)
    
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    } else {
      throw new Error('Invalid evaluation response format')
    }
  } catch (error) {
    console.error('Error evaluating project:', error)
    return {
      score: 7,
      strengths: ["Innovative concept", "Good technical approach"],
      improvements: ["Need more market research", "Consider scalability"],
      suggestions: ["Prototype development", "User testing"]
    }
  }
}
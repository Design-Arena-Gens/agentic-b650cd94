'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface ThoughtNode {
  id: string
  branch: string
  title: string
  content: string
  status: 'thinking' | 'complete' | 'pending'
  color: string
}

interface Query {
  text: string
  analysis: ThoughtNode[]
  finalAnswer: string
}

const exampleQueries: Query[] = [
  {
    text: "What's Apple's stock price?",
    analysis: [
      {
        id: '1',
        branch: 'Context Analysis',
        title: 'Interpreting Intent',
        content: 'User asks "Apple stock price" → Most likely wants: Current trading price (not history, not news, not analysis). Context: Financial query. Time-sensitivity: HIGH. Action: Proceed with real-time data retrieval.',
        status: 'pending',
        color: 'from-blue-500 to-cyan-500'
      },
      {
        id: '2',
        branch: 'Data Verification',
        title: 'Real-Time Check',
        content: 'Requires live data: YES. Training cutoff: January 2025. Stock data changes second-by-second. MUST use search tools. Sources needed: Financial APIs, market data providers. Cross-reference: Compare 2-3 sources for accuracy.',
        status: 'pending',
        color: 'from-purple-500 to-pink-500'
      },
      {
        id: '3',
        branch: 'Quality Critique',
        title: 'Answer Validation',
        content: 'Draft 1: "Apple stock is doing well..." → REJECTED (vague, no data). Draft 2: "AAPL is at $XXX..." → ACCEPTED. Includes: ticker symbol, exact price, timestamp, exchange, change %. No fluff. Pure signal.',
        status: 'pending',
        color: 'from-orange-500 to-red-500'
      }
    ],
    finalAnswer: 'AAPL: $195.71 (NASDAQ) ↑ 2.3% as of 3:47 PM ET, Jan 15, 2025'
  },
  {
    text: "How do I make scrambled eggs?",
    analysis: [
      {
        id: '1',
        branch: 'Context Analysis',
        title: 'User Expertise Level',
        content: 'Query simplicity suggests: beginner cook. No mention of gourmet techniques. Implied need: basic, reliable method. Constraints: common ingredients, standard kitchen tools. Skip: molecular gastronomy, sous vide methods.',
        status: 'pending',
        color: 'from-blue-500 to-cyan-500'
      },
      {
        id: '2',
        branch: 'Data Verification',
        title: 'Static Knowledge Check',
        content: 'Real-time data needed: NO. Cooking technique unchanged for decades. Training data sufficient. Verification: Cross-reference 3+ culinary sources from memory. Gordon Ramsay method ✓ Julia Child technique ✓ Scientific consensus ✓',
        status: 'pending',
        color: 'from-purple-500 to-pink-500'
      },
      {
        id: '3',
        branch: 'Quality Critique',
        title: 'Clarity Optimization',
        content: 'Draft: "First, you\'ll want to gather your eggs..." → REJECTED (weak language, slow start). Optimized: Direct imperative commands. Numbered steps. Time markers. Temperature specifics. Result: 70% shorter, 200% clearer.',
        status: 'pending',
        color: 'from-orange-500 to-red-500'
      }
    ],
    finalAnswer: '1. Crack 2-3 eggs into bowl, whisk with fork (30 sec). 2. Heat pan to medium-low, add 1 tbsp butter. 3. Pour eggs, wait 20 sec. 4. Gently push with spatula, forming curds (2 min). 5. Remove at 80% done (carries over). Season.'
  },
  {
    text: "Is AI dangerous?",
    analysis: [
      {
        id: '1',
        branch: 'Context Analysis',
        title: 'Philosophical Depth',
        content: 'Complex ethical question. User expects: nuanced answer, not binary yes/no. Implied sub-questions: existential risk? job displacement? bias? Tone needed: balanced, evidence-based. Avoid: fear-mongering OR blind optimism.',
        status: 'pending',
        color: 'from-blue-500 to-cyan-500'
      },
      {
        id: '2',
        branch: 'Data Verification',
        title: 'Multi-Source Synthesis',
        content: 'Recent developments: YES (post-2024 AI advances). Combine: technical papers (alignment research), expert opinions (Hinton, Bengio, LeCun), real incidents (bias cases), governance updates. Weight evidence strength: peer-reviewed > opinion.',
        status: 'pending',
        color: 'from-purple-500 to-pink-500'
      },
      {
        id: '3',
        branch: 'Quality Critique',
        title: 'Intellectual Honesty',
        content: 'Draft avoids controversy → REJECTED (dishonest). Redraft: Present risks (misalignment, concentration of power, job disruption) AND benefits (medical breakthroughs, accessibility). Epistemic humility: "uncertain" where truly uncertain. No false certainty.',
        status: 'pending',
        color: 'from-orange-500 to-red-500'
      }
    ],
    finalAnswer: 'AI poses specific, measurable risks (algorithmic bias, job displacement, potential misuse) and uncertain existential risks (misalignment if AGI achieved). Simultaneously enables breakthrough benefits (drug discovery, climate modeling). Danger level depends on: deployment speed, governance effectiveness, alignment research progress. Current consensus: cautiously optimistic with aggressive safety measures required.'
  }
]

export default function Home() {
  const [selectedQuery, setSelectedQuery] = useState<Query | null>(null)
  const [activeNodes, setActiveNodes] = useState<string[]>([])
  const [showAnswer, setShowAnswer] = useState(false)
  const [customQuery, setCustomQuery] = useState('')

  const processQuery = (query: Query) => {
    setSelectedQuery(query)
    setActiveNodes([])
    setShowAnswer(false)

    // Animate through each thought node
    query.analysis.forEach((node, index) => {
      setTimeout(() => {
        setActiveNodes(prev => [...prev, node.id])
        // Mark as complete after animation
        setTimeout(() => {
          setSelectedQuery(prev => {
            if (!prev) return prev
            const updated = { ...prev }
            updated.analysis[index].status = 'complete'
            return updated
          })
        }, 2000)
      }, index * 2500)
    })

    // Show final answer
    setTimeout(() => {
      setShowAnswer(true)
    }, query.analysis.length * 2500 + 1000)
  }

  const handleCustomQuery = () => {
    if (!customQuery.trim()) return

    const customAnalysis: Query = {
      text: customQuery,
      analysis: [
        {
          id: '1',
          branch: 'Context Analysis',
          title: 'Intent Detection',
          content: `Analyzing query: "${customQuery}". Identifying: domain (general knowledge, technical, creative), user expertise level, expected output format. Checking for ambiguity. Determining if clarification needed or if reasonable inference possible.`,
          status: 'pending',
          color: 'from-blue-500 to-cyan-500'
        },
        {
          id: '2',
          branch: 'Data Verification',
          title: 'Information Sourcing',
          content: 'Evaluating information requirements. Checking if real-time data needed or if training data sufficient. If external data required: identifying credible sources, cross-referencing multiple points. Assessing data recency requirements.',
          status: 'pending',
          color: 'from-purple-500 to-pink-500'
        },
        {
          id: '3',
          branch: 'Quality Critique',
          title: 'Response Optimization',
          content: 'Drafting initial response. Critiquing for: clarity, completeness, conciseness. Eliminating hedging language and filler words. Ensuring factual accuracy. Optimizing for user comprehension level. Validating no hallucinations present.',
          status: 'pending',
          color: 'from-orange-500 to-red-500'
        }
      ],
      finalAnswer: `[Synthesized response for: "${customQuery}"] This demonstrates the reasoning process. In actual implementation, each branch would perform deep analysis before formulating the optimal response.`
    }

    processQuery(customAnalysis)
    setCustomQuery('')
  }

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 text-glow">
            Tree of Thoughts
          </h1>
          <p className="text-xl text-purple-200 max-w-3xl mx-auto">
            Visualize how hyper-efficient AI reasoning works through branching thought processes.
            Watch as complex queries get deconstructed, verified, and optimized in real-time.
          </p>
        </motion.div>

        {/* Query Input */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <div className="max-w-3xl mx-auto">
            <div className="flex gap-3">
              <input
                type="text"
                value={customQuery}
                onChange={(e) => setCustomQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleCustomQuery()}
                placeholder="Enter your own query to analyze..."
                className="flex-1 px-6 py-4 bg-white/10 backdrop-blur-lg border border-purple-400/30 rounded-xl text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-400 text-lg"
              />
              <button
                onClick={handleCustomQuery}
                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl text-white font-semibold hover:scale-105 transition-transform"
              >
                Analyze
              </button>
            </div>
          </div>
        </motion.div>

        {/* Example Queries */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            Or Try Example Queries
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {exampleQueries.map((query, idx) => (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => processQuery(query)}
                className="p-6 bg-white/10 backdrop-blur-lg border border-purple-400/30 rounded-xl text-left hover:border-purple-400 transition-colors"
              >
                <div className="text-purple-300 text-sm font-semibold mb-2">
                  EXAMPLE {idx + 1}
                </div>
                <div className="text-white text-lg font-medium">
                  "{query.text}"
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Thought Process Visualization */}
        <AnimatePresence>
          {selectedQuery && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-12"
            >
              {/* Query Display */}
              <div className="text-center mb-12">
                <div className="inline-block px-6 py-3 bg-white/10 backdrop-blur-lg border border-purple-400/50 rounded-full">
                  <span className="text-purple-300 text-sm font-semibold mr-3">QUERY:</span>
                  <span className="text-white text-lg font-medium">"{selectedQuery.text}"</span>
                </div>
              </div>

              {/* Thought Branches */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {selectedQuery.analysis.map((node, idx) => (
                  <motion.div
                    key={node.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{
                      opacity: activeNodes.includes(node.id) ? 1 : 0.3,
                      scale: activeNodes.includes(node.id) ? 1 : 0.9,
                    }}
                    transition={{ duration: 0.5, delay: idx * 0.2 }}
                    className="relative"
                  >
                    <div className={`p-6 rounded-xl bg-gradient-to-br ${node.color} ${activeNodes.includes(node.id) ? 'box-glow' : ''}`}>
                      {/* Branch Label */}
                      <div className="text-white/80 text-xs font-bold uppercase tracking-wider mb-2">
                        {node.branch}
                      </div>

                      {/* Title */}
                      <h3 className="text-white text-xl font-bold mb-4">
                        {node.title}
                      </h3>

                      {/* Content */}
                      <p className="text-white/90 text-sm leading-relaxed mb-4">
                        {node.content}
                      </p>

                      {/* Status Indicator */}
                      <div className="flex items-center gap-2">
                        {node.status === 'pending' && !activeNodes.includes(node.id) && (
                          <div className="w-2 h-2 rounded-full bg-white/50" />
                        )}
                        {node.status === 'pending' && activeNodes.includes(node.id) && (
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ repeat: Infinity, duration: 1 }}
                            className="w-2 h-2 rounded-full bg-white"
                          />
                        )}
                        {node.status === 'complete' && (
                          <div className="w-2 h-2 rounded-full bg-green-400" />
                        )}
                        <span className="text-white/70 text-xs uppercase">
                          {node.status === 'complete' ? 'Complete' : activeNodes.includes(node.id) ? 'Processing' : 'Pending'}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Final Answer */}
              <AnimatePresence>
                {showAnswer && (
                  <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.8, type: "spring" }}
                    className="max-w-4xl mx-auto"
                  >
                    <div className="p-8 bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-lg border-2 border-green-400/50 rounded-2xl box-glow">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                        <h3 className="text-green-300 text-sm font-bold uppercase tracking-wider">
                          Finalized Output
                        </h3>
                      </div>
                      <p className="text-white text-xl leading-relaxed font-medium">
                        {selectedQuery.finalAnswer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="max-w-4xl mx-auto mt-20 p-8 bg-white/5 backdrop-blur-lg border border-purple-400/20 rounded-2xl"
        >
          <h2 className="text-3xl font-bold text-white mb-6 text-center">
            The Zero-Latency Accuracy Protocol
          </h2>
          <div className="space-y-4 text-purple-100">
            <p>
              <strong className="text-white">Branch 1 - Context Analysis:</strong> Decodes true user intent from raw query text.
              Analyzes implied needs, expertise level, and output expectations without requiring clarification.
            </p>
            <p>
              <strong className="text-white">Branch 2 - Data Verification:</strong> Determines if real-time data is needed.
              Cross-references multiple sources. Validates information accuracy before proceeding.
            </p>
            <p>
              <strong className="text-white">Branch 3 - Quality Critique:</strong> Ruthlessly evaluates draft responses.
              Eliminates vagueness, filler words, and hedging. Optimizes for maximum signal-to-noise ratio.
            </p>
            <p className="text-center text-purple-300 font-semibold mt-8">
              Result: Perfect, finalized answers in the first response. Every time.
            </p>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-20 text-purple-300/50 text-sm"
        >
          <p>Powered by Autonomous Super-Intelligence Architecture</p>
        </motion.div>
      </div>
    </main>
  )
}

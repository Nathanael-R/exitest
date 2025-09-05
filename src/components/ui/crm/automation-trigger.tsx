import { ArrowRight } from "lucide-react"
import { useState, useEffect } from "react"

type LoadingState = "idle" | "loading" | "succeeded" | "failed"

interface ApiState<T> {
  data: T | null
  status: LoadingState
  error: string | null
}

export interface TriggeredAction {
  type: string
  template: string
  agent: string
  note: string
}

interface AutomationData {
  conversationId: string
  output: {
    triggeredActions: TriggeredAction[]
    contactUpdated: boolean
    automationsStarted: string[]
  }
  _id: string
  id: string
}

interface AutomationTriggerProps {
  conversationId: string
}

export function AutomationTrigger({ conversationId }: AutomationTriggerProps) {
  const [automationData, setAutomationData] = useState<ApiState<AutomationData | null>>({
    data: null,
    status: "idle",
    error: null,
  })

  useEffect(() => {
    const fetchAutomationData = async () => {
      if (!conversationId) return

      setAutomationData(prev => ({
        ...prev,
        status: "loading",
        error: null
      }))

      try {
        const response = await fetch(
          "https://n8n-nzgas-u27047.vm.elestio.app/webhook/90dd98f3-463b-4117-87f7-bd0451ed45c5",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ conversationId }),
          }
        )

        if (!response.ok) {
          const errorText = await response.text()
          throw new Error(`Server responded with status: ${response.status} - ${errorText || 'No error details'}`)
        }

        const responseText = await response.text()
        
        if (!responseText.trim()) {
          setAutomationData({
            data: null,
            status: "succeeded",
            error: "No automation data available for this conversation"
          })
          return
        }

        let responseData
        try {
          responseData = JSON.parse(responseText)
        } catch (parseError) {
          console.error('Failed to parse automation data:', parseError)
          throw new Error('Invalid data format received from server')
        }

        if (!Array.isArray(responseData) || responseData.length === 0) {
          setAutomationData({
            data: null,
            status: "succeeded",
            error: "No automation data available for this conversation"
          })
          return
        }

        const automationInfo = responseData[0]
        
        if (!automationInfo || typeof automationInfo !== 'object') {
          throw new Error('Received invalid automation data format')
        }

        setAutomationData({
          data: automationInfo,
          status: "succeeded",
          error: null,
        })
      } catch (err) {
        const errorMessage = err instanceof Error 
          ? `Failed to load automation data: ${err.message}`
          : 'An unknown error occurred while loading automation data'
        
        console.error(errorMessage, err)
        setAutomationData({
          data: null,
          status: "failed",
          error: errorMessage
        })
      }
    }

    const timer = setTimeout(() => {
      fetchAutomationData()
    }, 1000)

    return () => clearTimeout(timer)
  }, [conversationId])

  const { data, status, error } = automationData
  const loading = status === "loading"
  const triggeredActions = data?.output?.triggeredActions || []

  if (loading) return <div className="text-center py-4">Loading automation data...</div>
  if (error) return <div className="text-red-400 p-4">Error: {error}</div>
  if (!triggeredActions.length) return <div className="text-gray-400 p-4">No automation triggers found</div>

  return (
    <div className="space-y-6">
      {triggeredActions.map((action, index) => (
        <div
          key={index}
          className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-6 items-center"
        >
          {/* Trigger */}
          <div className="p-4 backdrop-blur-md bg-white/5 rounded-lg font-bold border border-gray-700/50">
            <h4 className="text-yellow-400 font-bold mb-3">Trigger</h4>
            <div className="space-y-2 text-sm text-gray-300">
              <div>
                <span className="text-gray-400 font-bold">Type:</span>{" "}
                <span className="text-white font-bold">{action.type}</span>
              </div>
              {action.note && (
                <div>
                  <span className="text-gray-400">Note:</span>{" "}
                  <span className="text-white">{action.note}</span>
                </div>
              )}
            </div>
          </div>

          {/* Arrow */}
          <div className="flex items-center justify-center">
            <ArrowRight className="w-5 h-5 text-white" />
          </div>

          {/* Action */}
          <div className="p-4 backdrop-blur-md bg-white/5 rounded-lg font-bold border border-gray-700/50">
            <h4 className="text-blue-400 font-bold mb-3">Action</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-300 font-bold">Template:</span>
                <span className="text-white capitalize font-bold">
                  {action.template.replace(/-/g, " ")}
                </span>
              </div>
              {action.agent && (
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-gray-400 font-bold">Agent:</span>
                  <span className="text-white font-bold">{action.agent || "None"}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

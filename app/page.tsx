"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trash2, Users, Trophy, X, Sparkles, Clock, UserPlus } from "lucide-react"

interface User {
  id: string
  name: string
}

interface Winner {
  id: string
  name: string
  timestamp: Date
}

interface DrawHistory {
  id: string
  winners: Winner[]
  timestamp: Date
  totalParticipants: number
}

export default function LucyWinner() {
  const [users, setUsers] = useState<User[]>([])
  const [newUserName, setNewUserName] = useState("")
  const [numberOfWinners, setNumberOfWinners] = useState(1)
  const [winners, setWinners] = useState<Winner[]>([])
  const [drawHistory, setDrawHistory] = useState<DrawHistory[]>([])
  const [isSpinning, setIsSpinning] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [showWinnerModal, setShowWinnerModal] = useState(false)

  const addUser = () => {
    if (newUserName.trim() && !users.find((user) => user.name.toLowerCase() === newUserName.toLowerCase())) {
      const newUser: User = {
        id: Date.now().toString(),
        name: newUserName.trim(),
      }
      setUsers([...users, newUser])
      setNewUserName("")
    }
  }

  const removeUser = (id: string) => {
    setUsers(users.filter((user) => user.id !== id))
  }

  const selectWinners = () => {
    if (users.length === 0) return

    const maxWinners = Math.min(numberOfWinners, users.length)
    setShowWinnerModal(true)
    setIsSpinning(true)

    setTimeout(() => {
      const shuffled = [...users].sort(() => Math.random() - 0.5)
      const selectedWinners = shuffled.slice(0, maxWinners).map((user) => ({
        ...user,
        timestamp: new Date(),
      }))

      const newDraw: DrawHistory = {
        id: Date.now().toString(),
        winners: selectedWinners,
        timestamp: new Date(),
        totalParticipants: users.length,
      }

      setWinners(selectedWinners)
      setDrawHistory((prev) => [newDraw, ...prev])
      setIsSpinning(false)
      setShowConfetti(true)

      setTimeout(() => setShowConfetti(false), 5000)
    }, 3000)
  }

  const clearHistory = () => {
    setDrawHistory([])
  }

  const clearAllUsers = () => {
    setUsers([])
    setWinners([])
  }

  const confettiElements = Array.from({ length: 100 }, (_, i) => (
    <div
      key={i}
      className={`fixed w-3 h-3 rounded-full animate-bounce opacity-90`}
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 20}%`,
        animationDelay: `${Math.random() * 3}s`,
        animationDuration: `${2 + Math.random() * 3}s`,
        backgroundColor: [
          "#8B5CF6",
          "#A855F7",
          "#C084FC",
          "#DDD6FE",
          "#F59E0B",
          "#EF4444",
          "#10B981",
          "#3B82F6",
          "#EC4899",
          "#F97316",
        ][Math.floor(Math.random() * 10)],
      }}
    />
  ))

  const closeModal = () => {
    setShowWinnerModal(false)
    setIsSpinning(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4">
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {confettiElements}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-transparent animate-pulse" />
        </div>
      )}

      {showWinnerModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-40 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full mx-4 relative border">
            <Button variant="ghost" size="sm" onClick={closeModal} className="absolute top-2 right-2 z-10">
              <X className="w-4 h-4" />
            </Button>

            <div className="p-6 text-center space-y-6">
              {isSpinning ? (
                <>
                  <div className="relative">
                    <div className="w-48 h-32 mx-auto rounded-lg overflow-hidden shadow-lg">
                      <img
                        src="/images/winner-celebration.jpg"
                        alt="Winner Celebration"
                        className="w-full h-full object-cover animate-pulse scale-110 transition-transform duration-1000"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-gray-900">Selecting Winners...</h3>
                    <p className="text-gray-600">Please wait while we pick the winners</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-4">
                    <div className="w-16 h-16 mx-auto bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                      <Trophy className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">🎉 Winners Selected!</h3>
                  </div>

                  <div className="space-y-3">
                    {winners.map((winner, index) => (
                      <div
                        key={winner.id}
                        className="p-3 bg-purple-50 rounded-lg border border-purple-200 animate-bounce-in"
                        style={{ animationDelay: `${index * 0.2}s` }}
                      >
                        <div className="flex items-center justify-center gap-2">
                          <Badge className="bg-purple-600 text-white">#{index + 1}</Badge>
                          <span className="font-bold text-lg text-gray-900">{winner.name}</span>
                          <Sparkles className="w-4 h-4 text-purple-600" />
                        </div>
                      </div>
                    ))}
                  </div>

                  <Button onClick={closeModal} className="w-full bg-purple-600 text-white hover:bg-purple-700">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Close
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto space-y-6">
        <div className="text-center space-y-6 py-8">
          <div className="relative">
            <div className="flex items-center justify-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 via-purple-500 to-pink-500 transform rotate-45 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30">
                  <div className="w-10 h-10 bg-white transform -rotate-45 rounded-lg flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-purple-600 transform rotate-45" />
                  </div>
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full animate-pulse"></div>
              </div>
              <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 bg-clip-text text-transparent drop-shadow-lg">
                Lucky Winners
              </h1>
              <div className="relative">
                <Sparkles className="w-8 h-8 text-purple-500 animate-pulse" />
                <div className="absolute inset-0 w-8 h-8 bg-purple-500/20 rounded-full animate-ping"></div>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 via-transparent to-pink-500/10 blur-3xl -z-10"></div>
          </div>
          <p className="text-xl text-gray-600 font-medium">Add members and let fate decide who gets picked!</p>
        </div>

        <Card className="bg-white shadow-xl shadow-purple-500/20 border-0 ring-1 ring-purple-100">
          <CardContent className="p-6">
            <div className="flex gap-3">
              <Input
                placeholder="Enter member name..."
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && addUser()}
                className="flex-1 h-12 border-gray-200 focus:border-purple-500 focus:ring-purple-500"
              />
              <Button
                onClick={addUser}
                disabled={!newUserName.trim()}
                className="h-12 px-6 bg-purple-400 hover:bg-purple-500 text-white"
              >
                <UserPlus className="w-4 h-4 mr-2" />
                Add Member
              </Button>
            </div>

            {users.length > 0 && (
              <div className="flex justify-end mt-4">
                <Button
                  variant="outline"
                  onClick={clearAllUsers}
                  className="border-red-300 text-red-600 hover:bg-red-50 bg-transparent"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear All
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-6">
          <Card className="bg-white shadow-xl shadow-blue-500/20 border-0 ring-1 ring-blue-100">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Users className="w-5 h-5" />
                Members ({users.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {users.length > 0 ? (
                users.map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <span className="font-medium text-gray-900">{user.name}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeUser(user.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50 bg-transparent"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Users className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No members added yet</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-white shadow-xl shadow-green-500/20 border-0 ring-1 ring-green-100">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Clock className="w-5 h-5" />
                  Draw History
                </CardTitle>
                {drawHistory.length > 0 && (
                  <Button variant="ghost" size="sm" onClick={clearHistory} className="text-red-500 hover:text-red-700">
                    Clear History
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {drawHistory.length > 0 ? (
                drawHistory.slice(0, 5).map((draw) => (
                  <div key={draw.id} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {draw.timestamp.toLocaleDateString()}{" "}
                        {draw.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </span>
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {draw.totalParticipants} total
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {draw.winners.map((winner, index) => (
                        <Badge key={winner.id} variant="secondary" className="bg-purple-100 text-purple-700">
                          {winner.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Clock className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No draws yet</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <Card className="bg-white shadow-xl shadow-orange-500/20 border-0 ring-1 ring-orange-100">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Trophy className="w-5 h-5" />
              Pick Winners
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <label className="text-sm font-medium text-gray-700">Number of winners:</label>
              <Input
                type="number"
                min="1"
                max={users.length || 1}
                value={numberOfWinners}
                onChange={(e) =>
                  setNumberOfWinners(Math.max(1, Math.min(users.length || 1, Number.parseInt(e.target.value) || 1)))
                }
                className="w-20 border-gray-200 focus:border-purple-500 focus:ring-purple-500"
                disabled={users.length === 0}
              />
            </div>

            <Button
              onClick={selectWinners}
              disabled={isSpinning || users.length === 0}
              className="w-full h-12 text-lg font-semibold bg-purple-600 hover:bg-purple-700 text-white"
              size="lg"
            >
              <Trophy className="w-5 h-5 mr-2" />
              {users.length === 0
                ? "Add members to start"
                : `Pick ${numberOfWinners} Winner${numberOfWinners !== 1 ? "s" : ""}!`}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

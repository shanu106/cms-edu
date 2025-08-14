"use client"

import type React from "react"

import { useState } from "react"
import { Plus, Edit, Trash2, Users, Clock, Mail, Building } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"

interface students {
  id: number
  name: string
  email: string
  class: string
  subjects: string[]
}

interface AdminStudentManagementProps {
  students: students[]
  onAddStudent: (student: Omit<students, "id">) => void
  onUpdateStudent: (id: number, student: Partial<students>) => void
  onDeleteStudent: (id: number) => void
}

export default function AdminStudentManagement({
  students,
  onAddStudent,
  onUpdateStudent,
  onDeleteStudent,
}: AdminStudentManagementProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingStudent, setEditingStudent] = useState<students | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subjects: "",
    class: "",
  })

  const subjects = ["Mathematics", "Physics", "Chemistry", "English", "Computer Science", "Biology", "History"]
  const classes = ["kg-group", "first", "second", "third", "fourth", "fifth"]

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      subjects: "",
      class:""
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const studentData = {
      name: formData.name,
      email: formData.email,
      class:formData.class,
        subjects: formData.subjects
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s),
    }

    if (editingStudent) {
      onUpdateStudent(editingStudent.id, studentData)
      setEditingStudent(null)
    } else {
      onAddStudent(studentData)
      setIsAddDialogOpen(false)
    }

    resetForm()
  }

  const handleEdit = (students: students) => {
    setEditingStudent(students)
    setFormData({
      name: students.name,
      email: students.email,
      subjects: students.subjects.join(", "),
      class: students.class
    })
  }


 

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Student Management
          </CardTitle>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Add New student
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New student</DialogTitle>
              </DialogHeader>
              {/* //fdjfkdjfkdfjdkfjdksfjkdsfjdskfjdskfjdskfjsdfksdjfksdjfksdfjsdkfjsdkfjsdfksdjfksdfjsdsjdfgkksdfjgsd */}

 <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
            required
          />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="classes">classes</Label>
          <Select
            value={formData.class}
            onValueChange={(value) => setFormData((prev) => ({ ...prev, class: value }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select class" />
            </SelectTrigger>
            <SelectContent>
              {classes.map((cl) => (
                <SelectItem key={cl} value={cl}>
                  {cl}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
       
      </div>

      <div>
        <Label htmlFor="subjects">Subjects (comma-separated)</Label>
        <Textarea
          id="subjects"
          value={formData.subjects}
          onChange={(e) => setFormData((prev) => ({ ...prev, subjects: e.target.value }))}
          placeholder="Mathematics, Statistics, Calculus"
          required
        />
      </div>

     

      <div className="flex justify-end space-x-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            if (editingStudent) {
              setEditingStudent(null)
            } else {
              setIsAddDialogOpen(false)
            }
            resetForm()
          }}
        >
          Cancel
        </Button>
        <Button type="submit">{editingStudent ? "Update Student" : "Add Student"}</Button>
      </div>
    </form>

               {/* //fdjfkdjfkdfjdkfjdksfjkdsfjdskfjdskfjdskfjsdfksdjfksdjfksdfjsdkfjsdkfjsdfksdjfksdfjsdsjdfgkksdfjgsd */}
             
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {students.map((student) => (
            <div
              key={student.id}
              className="border rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-3 flex-1">
                  <div className="flex items-center gap-4">
                    <h4 className="font-semibold text-lg text-gray-900">{student.name}</h4>
                    <Badge variant="outline" className="text-xs">
                      <Building className="h-3 w-3 mr-1" />
                        {student.class}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Mail className="h-4 w-4" />
                    {student.email}
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {student.subjects.map((subject) => (
                      <Badge key={subject} variant="secondary" className="text-xs">
                        {subject}
                      </Badge>
                    ))}
                  </div>

                  
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(student)}
                    className="flex items-center gap-1"
                  >
                    <Edit className="h-3 w-3" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onDeleteStudent(student.id)}
                    className="flex items-center gap-1 text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-3 w-3" />
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Edit Dialog */}
        <Dialog open={!!editingStudent} onOpenChange={(open) => !open && setEditingStudent(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Teacher: {editingStudent?.name}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
            required
          />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="class">class</Label>
          <Select 
          defaultValue="first"
            value={formData.class}
            onValueChange={(value) => setFormData((prev) => ({ ...prev, class: value }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select class" />
            </SelectTrigger>
            <SelectContent >
              {classes.map((cl) => (
                <SelectItem key={cl} value={cl}>
                  {cl}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      
      </div>

      <div>
        <Label htmlFor="subjects">Subjects (comma-separated)</Label>
        <Textarea
          id="subjects"
          value={formData.subjects}
          onChange={(e) => setFormData((prev) => ({ ...prev, subjects: e.target.value }))}
          placeholder="Mathematics, Statistics, Calculus"
          required
        />
      </div>

    

      <div className="flex justify-end space-x-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            if (editingStudent) {
              setEditingStudent(null)
            } else {
              setIsAddDialogOpen(false)
            }
            resetForm()
          }}
        >
          Cancel
        </Button>
        <Button type="submit">{editingStudent ? "Update student" : "Add student"}</Button>
      </div>
    </form>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}

import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ConfirmModal } from '@/components/ui/ConfirmModal';
import { useToastNotification } from '@/components/ui/ToastNotification';
import { motion } from 'framer-motion';
import { Plus, Pencil, Trash2, Users, BookOpen, GraduationCap } from 'lucide-react';

const mockCourses = [
  { _id: '1', title: 'Complete React Developer Course 2024', category: 'Web Development', price: 0, difficulty: 'intermediate' },
  { _id: '2', title: 'Python for Data Science', category: 'Data Science', price: 49, difficulty: 'beginner' },
];

const mockUsers = [
  { _id: 'u1', name: 'John Doe', email: 'john@example.com', role: 'user' },
  { _id: 'u2', name: 'Jane Smith', email: 'jane@example.com', role: 'admin' },
];

const Admin = () => {
  const { showToast } = useToastNotification();
  const [courses, setCourses] = useState(mockCourses);
  const [deleteModal, setDeleteModal] = useState<{ open: boolean; id: string | null }>({ open: false, id: null });

  const handleDelete = () => {
    if (deleteModal.id) {
      setCourses(courses.filter((c) => c._id !== deleteModal.id));
      showToast('Course deleted successfully', 'success');
    }
    setDeleteModal({ open: false, id: null });
  };

  const stats = [
    { label: 'Total Courses', value: courses.length, icon: BookOpen },
    { label: 'Total Users', value: mockUsers.length, icon: Users },
    { label: 'Enrollments', value: 156, icon: GraduationCap },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 section-padding">
        <div className="container-wide">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage courses, users, and enrollments</p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-card rounded-xl border p-6 card-shadow">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-primary/10"><stat.icon className="h-6 w-6 text-primary" /></div>
                  <div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Tabs defaultValue="courses">
            <TabsList className="mb-6">
              <TabsTrigger value="courses">Courses</TabsTrigger>
              <TabsTrigger value="users">Users</TabsTrigger>
            </TabsList>

            <TabsContent value="courses">
              <div className="bg-card rounded-xl border">
                <div className="p-4 border-b flex items-center justify-between">
                  <Input placeholder="Search courses..." className="max-w-xs" />
                  <Button className="gap-2"><Plus className="h-4 w-4" /> Add Course</Button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-muted/50">
                      <tr>
                        <th className="text-left p-4 font-medium">Title</th>
                        <th className="text-left p-4 font-medium">Category</th>
                        <th className="text-left p-4 font-medium">Price</th>
                        <th className="text-left p-4 font-medium">Level</th>
                        <th className="text-right p-4 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {courses.map((course) => (
                        <tr key={course._id} className="border-t">
                          <td className="p-4 font-medium">{course.title}</td>
                          <td className="p-4 text-muted-foreground">{course.category}</td>
                          <td className="p-4">{course.price === 0 ? 'Free' : `$${course.price}`}</td>
                          <td className="p-4 capitalize">{course.difficulty}</td>
                          <td className="p-4 text-right">
                            <Button variant="ghost" size="sm"><Pencil className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="sm" onClick={() => setDeleteModal({ open: true, id: course._id })}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="users">
              <div className="bg-card rounded-xl border overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="text-left p-4 font-medium">Name</th>
                      <th className="text-left p-4 font-medium">Email</th>
                      <th className="text-left p-4 font-medium">Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockUsers.map((user) => (
                      <tr key={user._id} className="border-t">
                        <td className="p-4 font-medium">{user.name}</td>
                        <td className="p-4 text-muted-foreground">{user.email}</td>
                        <td className="p-4 capitalize">{user.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
      <ConfirmModal isOpen={deleteModal.open} onClose={() => setDeleteModal({ open: false, id: null })} onConfirm={handleDelete} title="Delete Course" message="Are you sure? This cannot be undone." confirmText="Delete" variant="danger" />
    </div>
  );
};

export default Admin;

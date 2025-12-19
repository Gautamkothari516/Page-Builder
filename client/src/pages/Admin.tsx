import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertProjectSchema, insertClientSchema, type InsertProject, type InsertClient } from "@shared/routes";
import { useProjects, useCreateProject } from "@/hooks/use-projects";
import { useClients, useCreateClient } from "@/hooks/use-clients";
import { useContacts } from "@/hooks/use-contacts";
import { useSubscribers } from "@/hooks/use-subscribers";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Plus, LayoutDashboard, Users, MessageSquare, Mail } from "lucide-react";
import { Link } from "wouter";

// --- SUB-COMPONENTS FOR ADMIN ---

function ProjectManager() {
  const { toast } = useToast();
  const { data: projects, isLoading } = useProjects();
  const createProject = useCreateProject();

  const form = useForm<InsertProject>({
    resolver: zodResolver(insertProjectSchema),
    defaultValues: { name: "", description: "", imageUrl: "" }
  });

  const onSubmit = (data: InsertProject) => {
    createProject.mutate(data, {
      onSuccess: () => {
        toast({ title: "Success", description: "Project added successfully" });
        form.reset();
      },
      onError: (err) => toast({ title: "Error", description: err.message, variant: "destructive" })
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Add New Project</CardTitle>
          <CardDescription> showcase your latest work on the landing page.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Project Name</label>
              <Input {...form.register("name")} placeholder="e.g. Fintech App Redesign" />
              {form.formState.errors.name && <p className="text-red-500 text-xs">{form.formState.errors.name.message}</p>}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Image URL</label>
              {/* Note: In a real app, use a file uploader. For simplicity, we use URL string. */}
              {/* Unsplash abstract tech image */}
              <Input {...form.register("imageUrl")} placeholder="https://images.unsplash.com/..." />
              {form.formState.errors.imageUrl && <p className="text-red-500 text-xs">{form.formState.errors.imageUrl.message}</p>}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Description</label>
              <Textarea {...form.register("description")} placeholder="Describe the project..." rows={4} />
              {form.formState.errors.description && <p className="text-red-500 text-xs">{form.formState.errors.description.message}</p>}
            </div>
            <Button type="submit" disabled={createProject.isPending} className="w-full">
              {createProject.isPending ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : <Plus className="mr-2 h-4 w-4" />}
              Add Project
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Existing Projects</CardTitle>
          <CardDescription>List of all projects currently displayed.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? <Loader2 className="animate-spin" /> : (
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
              {projects?.map(project => (
                <div key={project.id} className="flex items-center space-x-4 p-4 border rounded-lg bg-muted/20">
                  <img src={project.imageUrl} alt={project.name} className="w-16 h-16 rounded object-cover bg-muted" />
                  <div>
                    <h4 className="font-bold text-sm">{project.name}</h4>
                    <p className="text-xs text-muted-foreground line-clamp-1">{project.description}</p>
                  </div>
                </div>
              ))}
              {projects?.length === 0 && <p className="text-sm text-muted-foreground text-center py-4">No projects yet.</p>}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function ClientManager() {
  const { toast } = useToast();
  const { data: clients, isLoading } = useClients();
  const createClient = useCreateClient();

  const form = useForm<InsertClient>({
    resolver: zodResolver(insertClientSchema),
    defaultValues: { name: "", designation: "", description: "", imageUrl: "" }
  });

  const onSubmit = (data: InsertClient) => {
    createClient.mutate(data, {
      onSuccess: () => {
        toast({ title: "Success", description: "Client testimonial added" });
        form.reset();
      },
      onError: (err) => toast({ title: "Error", description: err.message, variant: "destructive" })
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Add Client Testimonial</CardTitle>
          <CardDescription>Add happy clients to the testimonials section.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Client Name</label>
                <Input {...form.register("name")} placeholder="Jane Smith" />
                {form.formState.errors.name && <p className="text-red-500 text-xs">{form.formState.errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Designation</label>
                <Input {...form.register("designation")} placeholder="CEO, TechCo" />
                {form.formState.errors.designation && <p className="text-red-500 text-xs">{form.formState.errors.designation.message}</p>}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Avatar URL</label>
              {/* Unsplash portrait */}
              <Input {...form.register("imageUrl")} placeholder="https://images.unsplash.com/..." />
              {form.formState.errors.imageUrl && <p className="text-red-500 text-xs">{form.formState.errors.imageUrl.message}</p>}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Testimonial</label>
              <Textarea {...form.register("description")} placeholder="They did amazing work..." rows={3} />
              {form.formState.errors.description && <p className="text-red-500 text-xs">{form.formState.errors.description.message}</p>}
            </div>
            <Button type="submit" disabled={createClient.isPending} className="w-full">
              {createClient.isPending ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : <Plus className="mr-2 h-4 w-4" />}
              Add Client
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Testimonials List</CardTitle>
          <CardDescription>Manage existing testimonials.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? <Loader2 className="animate-spin" /> : (
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
              {clients?.map(client => (
                <div key={client.id} className="flex items-start space-x-4 p-4 border rounded-lg bg-muted/20">
                  <img src={client.imageUrl} alt={client.name} className="w-10 h-10 rounded-full object-cover bg-muted" />
                  <div>
                    <h4 className="font-bold text-sm">{client.name}</h4>
                    <p className="text-xs font-semibold text-primary mb-1">{client.designation}</p>
                    <p className="text-xs text-muted-foreground line-clamp-2">"{client.description}"</p>
                  </div>
                </div>
              ))}
              {clients?.length === 0 && <p className="text-sm text-muted-foreground text-center py-4">No clients yet.</p>}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function ContactViewer() {
  const { data: contacts, isLoading } = useContacts();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Contact Submissions</CardTitle>
        <CardDescription>Messages received from the contact form.</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? <Loader2 className="animate-spin" /> : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Full Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Mobile</TableHead>
                <TableHead>City</TableHead>
                <TableHead className="text-right">ID</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {contacts?.map((contact) => (
                <TableRow key={contact.id}>
                  <TableCell className="font-medium">{contact.fullName}</TableCell>
                  <TableCell>{contact.email}</TableCell>
                  <TableCell>{contact.mobile}</TableCell>
                  <TableCell>{contact.city}</TableCell>
                  <TableCell className="text-right text-muted-foreground">#{contact.id}</TableCell>
                </TableRow>
              ))}
              {contacts?.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center h-24 text-muted-foreground">
                    No messages yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}

function SubscriberViewer() {
  const { data: subscribers, isLoading } = useSubscribers();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Newsletter Subscribers</CardTitle>
        <CardDescription>List of collected email addresses.</CardDescription>
      </CardHeader>
      <CardContent>
         {isLoading ? <Loader2 className="animate-spin" /> : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Email Address</TableHead>
                <TableHead className="text-right">Subscriber ID</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {subscribers?.map((sub) => (
                <TableRow key={sub.id}>
                  <TableCell className="font-medium">{sub.email}</TableCell>
                  <TableCell className="text-right text-muted-foreground">#{sub.id}</TableCell>
                </TableRow>
              ))}
               {subscribers?.length === 0 && (
                <TableRow>
                  <TableCell colSpan={2} className="text-center h-24 text-muted-foreground">
                    No subscribers yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}

// --- MAIN ADMIN PAGE ---
export default function Admin() {
  return (
    <div className="min-h-screen bg-muted/20">
      <nav className="bg-card border-b border-border sticky top-0 z-10 px-6 py-4 flex justify-between items-center shadow-sm">
        <h1 className="text-xl font-bold font-display">Admin Dashboard</h1>
        <Link href="/">
          <Button variant="outline" size="sm">Back to Home</Button>
        </Link>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <Tabs defaultValue="projects" className="space-y-6">
          <TabsList className="bg-card border border-border p-1 h-auto grid grid-cols-4 gap-1 w-full md:w-auto md:inline-grid">
            <TabsTrigger value="projects" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-2">
              <LayoutDashboard className="w-4 h-4 mr-2" /> Projects
            </TabsTrigger>
            <TabsTrigger value="clients" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-2">
              <Users className="w-4 h-4 mr-2" /> Clients
            </TabsTrigger>
            <TabsTrigger value="contacts" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-2">
              <MessageSquare className="w-4 h-4 mr-2" /> Messages
            </TabsTrigger>
            <TabsTrigger value="subscribers" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-2">
              <Mail className="w-4 h-4 mr-2" /> Subscribers
            </TabsTrigger>
          </TabsList>

          <TabsContent value="projects" className="animate-in fade-in-50 duration-500">
            <ProjectManager />
          </TabsContent>
          <TabsContent value="clients" className="animate-in fade-in-50 duration-500">
            <ClientManager />
          </TabsContent>
          <TabsContent value="contacts" className="animate-in fade-in-50 duration-500">
            <ContactViewer />
          </TabsContent>
          <TabsContent value="subscribers" className="animate-in fade-in-50 duration-500">
            <SubscriberViewer />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

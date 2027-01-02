import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function CreateOrganizationPage() {
  return (
    <div className="space-y-4">
      <h1 className="texty-2xl font-bold">Create Organization</h1>

      <form className="space-y-4">
        <div className="space-y-1">
          <Label htmlFor="email">E-mail</Label>
          <Input id="email" type="email" placeholder="E-mail" />

          {/* {errors?.email && (
            <p className="text-xs text-destructive">{errors.email[0]}</p>
          )} */}
        </div>

        <Button type="submit" className="w-full">
          Save Organization
        </Button>

        <Separator />
      </form>
    </div>
  );
}

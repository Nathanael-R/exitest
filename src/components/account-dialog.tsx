import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuthStore } from "@/lib/authStore";
import { auth, db } from "@/lib/firebase";
import { IANATimezones } from "@/data/timezones";
import { sendPasswordResetEmail, updateProfile } from "firebase/auth";
import {
  doc,
  getDoc,
  getDocFromServer,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import {
  Eye,
  EyeOff,
  ImagePlus,
  LogOut,
  Pencil,
  X,
  HelpCircle,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
type AccountDialogProps = {
  trigger: React.ReactNode;
  onLogout: () => void;
  onStartTour?: () => void;
};

function getResolvedTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch {
    return "UTC";
  }
}

function getSupportedTimezones(): string[] {
  const intl = Intl as typeof Intl & {
    supportedValuesOf?: (key: "timeZone") => string[];
  };
  try {
    const supported = intl.supportedValuesOf?.("timeZone");
    if (supported && supported.length > 0) {
      return supported;
    }
  } catch (error) {
    console.warn("Failed to resolve Intl.supportedValuesOf('timeZone')", error);
  }
  return IANATimezones;
}

export default function AccountDialog({
  trigger,
  onLogout,
  onStartTour,
}: AccountDialogProps) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const user = useAuthStore((s) => s.user);
  const storedTimezone = useAuthStore((s) => s.timezone);
  const setStoreUser = useAuthStore((s) => s.setUser);
  const setStoreTimezone = useAuthStore((s) => s.setTimezone);
  const currentUser = auth.currentUser;

  const [values, setValues] = useState({
    firstName: user?.displayName || "",
    email: user?.email || "",
    userId: user?.uid || "",
  });
  const [timezone, setTimezone] = useState<string>(
    () => storedTimezone || getResolvedTimezone()
  );
  const [timezoneSearch, setTimezoneSearch] = useState("");
  const availableTimezones = useMemo(() => getSupportedTimezones(), []);
  const filteredTimezones = useMemo(() => {
    const query = timezoneSearch.trim().toLowerCase();
    if (!query) return availableTimezones;
    return availableTimezones.filter((tz) => tz.toLowerCase().includes(query));
  }, [availableTimezones, timezoneSearch]);
  const [photoURL, setPhotoURL] = useState<string>("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [prevPassword, setPrevPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const canConfirm = Boolean(
    prevPassword &&
      newPassword &&
      confirmPassword &&
      newPassword === confirmPassword
  );

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      firstName: user?.displayName || "",
      email: user?.email || "",
      userId: user?.uid || "",
    }));

    if (storedTimezone) {
      setTimezone(storedTimezone);
    }
  }, [user?.displayName, user?.email, user?.uid, storedTimezone]);

  useEffect(() => {
    async function fetchPhotoURL() {
      if (!user?.uid) return;
      try {
        const docRef = doc(db, "onioko", user.uid);
        let docSnap;
        try {
          docSnap = await getDocFromServer(docRef);
        } catch (err) {
          console.error("getDocFromServer failed", err);
          docSnap = await getDoc(docRef);
        }
        if (docSnap && docSnap.exists()) {
          const data = docSnap.data();
          if (data.profilePicture) {
            setPhotoURL(data.profilePicture);
          } else if (user?.photoURL) {
            setPhotoURL(user.photoURL);
          }

          if (typeof data.displayName === "string" && data.displayName.trim()) {
            setValues((prev) => ({
              ...prev,
              firstName: data.displayName.trim(),
            }));
          }

          if (typeof data.timezone === "string" && data.timezone) {
            setTimezone(data.timezone);
            if (data.timezone !== storedTimezone) {
              setStoreTimezone(data.timezone);
            }
          }
          return;
        }
        // fallback to auth profile
        if (user?.photoURL) setPhotoURL(user.photoURL);
      } catch (err) {
        console.error("fetchPhotoURL failed", err);
        if (user?.photoURL) setPhotoURL(user.photoURL);
      }
    }
    fetchPhotoURL();
  }, [user?.uid, open, user?.photoURL, setStoreTimezone, storedTimezone]);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewURL, setPreviewURL] = useState<string>("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const MAX_FILE_SIZE = 5 * 1024 * 1024;
  const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png"];

  const handleUpload = async (file: File) => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      toast.error(t("account.profilePicture.unsupportedTypeTitle"), {
        description: t("account.profilePicture.unsupportedTypeDesc"),
      });
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      toast.error(t("account.profilePicture.fileTooLargeTitle"), {
        description: t("account.profilePicture.fileTooLargeDesc"),
      });
      return;
    }
    setUploading(true);
    setUploadProgress(0);
    const toastId = toast.loading(
      t("account.profilePicture.uploading") + " 0% "
    );
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("uniqueId", values.userId);
      const response = await fetch(
        "https://api.exideus.de/upload-bg-image?uniqueId=" + values.userId,
        {
          method: "POST",
          body: formData,
        }
      );
      if (!response.ok) throw new Error("Failed to upload image");
      const data = await response.json();
      setPhotoURL(data.url);
      await updateDoc(doc(db, "onioko", auth.currentUser!.uid), {
        profilePicture: data.url,
      });
      toast.success(t("account.profilePicture.uploadSuccess"), { id: toastId });
    } catch (e) {
      console.error("Upload failed", e);
      toast.error(t("account.profilePicture.uploadFailed"), { id: toastId });
    } finally {
      setUploadProgress(null);
      setUploading(false);
    }
  };

  const onPickFile = () => fileInputRef.current?.click();

  const onSave = async () => {
    setSaving(true);
    try {
      const activeUser = auth.currentUser;
      if (!activeUser) {
        toast.error(t("account.save.noSession", "No active session found"));
        return;
      }

      const trimmedName = values.firstName.trim();
      const updates: Record<string, unknown> = {};

      if (trimmedName.length > 0) {
        updates.displayName = trimmedName;
      }

      if (timezone) {
        updates.timezone = timezone;
      }

      if (Object.keys(updates).length > 0) {
        await setDoc(doc(db, "onioko", activeUser.uid), updates, {
          merge: true,
        });
      }

      if (
        trimmedName.length > 0 &&
        trimmedName !== (activeUser.displayName || "")
      ) {
        await updateProfile(activeUser, { displayName: trimmedName });
        setStoreUser(auth.currentUser);
        setValues((prev) => ({ ...prev, firstName: trimmedName }));
      }

      if (timezone) {
        setStoreTimezone(timezone);
      }

      // If a new image is selected, upload it first
      if (selectedImage) {
        await handleUpload(selectedImage);
        setSelectedImage(null);
        setPreviewURL("");
      }
      toast.success(t("account.save.accountUpdated"));
      setOpen(false);
    } catch (e) {
      console.error("Save failed", e);
      toast.error(t("account.save.saveFailed"));
    } finally {
      setSaving(false);
    }
  };

  const handleDialogOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) {
      setTimezoneSearch("");
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleDialogOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="w-[95vw] max-w-2xl bg-black text-white border-border/30 p-0 max-h-[90vh] overflow-y-auto">
        <Tabs defaultValue="account" className="flex flex-col sm:flex-row">
          <div className="w-full border-b border-white/10 p-4 flex flex-col gap-4 sm:w-48 sm:border-b-0 sm:border-r">
            <TabsList className="flex w-full flex-row items-center justify-center gap-2 bg-transparent sm:flex-col sm:items-stretch sm:justify-start sm:min-h-32">
              <TabsTrigger
                value="account"
                className="flex-1 whitespace-nowrap text-center data-[state=active]:bg-white/10 data-[state=active]:text-white p-2 sm:flex-none sm:w-full sm:justify-start sm:text-left"
              >
                {t("account.tabs.account")}
              </TabsTrigger>
              <TabsTrigger
                value="security"
                className="flex-1 whitespace-nowrap text-center data-[state=active]:bg-white/10 data-[state=active]:text-white p-2 sm:flex-none sm:w-full sm:justify-start sm:text-left"
              >
                {t("account.tabs.security")}
              </TabsTrigger>
            </TabsList>
            <Button
              onClick={() => onLogout()}
              variant="ghost"
              className="hidden w-full text-red-400 hover:text-red-300 sm:mt-auto sm:flex sm:w-auto"
              type="button"
            >
              <LogOut className="h-4 w-4 mr-2" /> {t("account.logout")}
            </Button>
          </div>

          <div className="flex-1 p-4 sm:p-6">
            <TabsContent value="account" className="mt-4 sm:mt-6">
              <DialogHeader className="flex items-center justify-between gap-3 sm:flex-col sm:items-start sm:gap-2">
                <DialogTitle className="text-xl font-semibold text-left sm:text-2xl">
                  {t("account.dialogTitle")}
                </DialogTitle>
                <Button
                  onClick={() => onLogout()}
                  variant="ghost"
                  type="button"
                  className="flex items-center gap-2 rounded-full border border-red-400/30 bg-red-500/10 px-4 py-1.5 text-sm text-red-200 hover:bg-red-500/20 sm:hidden"
                >
                  <LogOut className="h-4 w-4" /> {t("account.logout")}
                </Button>
              </DialogHeader>
              <div className="mt-6">
                <div>
                  <Label htmlFor="firstName">
                    {t("account.firstName.label")}
                  </Label>
                  <Input
                    id="firstName"
                    value={values.firstName}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, firstName: e.target.value }))
                    }
                    autoComplete="name"
                    className="mt-2 bg-white/5 border-white/10 text-white placeholder:text-white/50 focus-visible:ring-white/30"
                    placeholder={t("account.firstName.placeholder")}
                  />
                </div>

                <div className="mt-4">
                  <Label htmlFor="email">{t("account.email.label")}</Label>
                  <Input
                    id="email"
                    type="email"
                    value={values.email}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, email: e.target.value }))
                    }
                    disabled
                    className="mt-2 bg-white/5 border-white/10 text-white placeholder:text-white/50"
                    placeholder={t("account.email.placeholder")}
                  />
                </div>

                <div className="mt-4">
                  <Label htmlFor="timezone">
                    {t("auth.timezone", "Timezone")}
                  </Label>
                  <p className="mt-1 text-xs text-white/60">
                    {t("account.timezone.description")}
                    <span className="font-medium text-white">
                      {timezone || t("account.timezone.notSet", "Not set")}
                    </span>
                  </p>
                  <Select
                    value={timezone}
                    onValueChange={(value) => {
                      setTimezone(value);
                      setTimezoneSearch("");
                    }}
                    onOpenChange={(isOpen) => {
                      if (!isOpen) {
                        setTimezoneSearch("");
                      }
                    }}
                  >
                    <SelectTrigger className="mt-2 bg-white/5 border-white/10 text-white">
                      <SelectValue
                        placeholder={t(
                          "account.timezone.search",
                          "Select your timezone"
                        )}
                      />
                    </SelectTrigger>
                    <SelectContent className="max-h-80">
                      <div className="sticky top-0 z-10 bg-background p-2">
                        <Input
                          id="timezone-search"
                          type="text"
                          placeholder={t(
                            "account.timezone.search",
                            "Search for timezone..."
                          )}
                          value={timezoneSearch}
                          onChange={(event) =>
                            setTimezoneSearch(event.target.value)
                          }
                          autoFocus
                        />
                      </div>
                      <ScrollArea className="max-h-60">
                        {filteredTimezones.length > 0 ? (
                          filteredTimezones.map((tz) => (
                            <SelectItem key={tz} value={tz}>
                              {tz}
                            </SelectItem>
                          ))
                        ) : (
                          <div className="px-3 py-2 text-sm text-muted-foreground">
                            {t(
                              "form.profile.timezone.noResults",
                              "No matches found"
                            )}
                          </div>
                        )}
                      </ScrollArea>
                    </SelectContent>
                  </Select>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Profile picture */}
                  <div>
                    <div className="text-sm font-medium">
                      {t("account.profilePicture.title")}
                    </div>
                    <div className="mt-3 size-28 rounded-lg border border-dashed border-white/20 grid place-items-center relative overflow-hidden">
                      {previewURL || photoURL ? (
                        <img
                          src={previewURL || photoURL}
                          alt="profile"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <ImagePlus className="h-6 w-6 text-white/60" />
                      )}
                      {uploading && (
                        <div className="absolute inset-0 bg-black/40 grid place-items-center">
                          <div className="text-xs text-white">
                            {uploadProgress !== null
                              ? `${uploadProgress}%`
                              : t("account.profilePicture.uploading")}
                          </div>
                        </div>
                      )}
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) {
                            setSelectedImage(f);
                            setPreviewURL(URL.createObjectURL(f));
                          }
                        }}
                      />
                      {photoURL && (
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          className="absolute -right-2 -top-2 p-1 rounded-full bg-white/10 border border-white/20"
                          onClick={() => setPhotoURL("")}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      )}
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        disabled={uploading}
                        className="absolute -right-2 -bottom-2 p-1 rounded-full bg-white/10 border border-white/20"
                        onClick={onPickFile}
                      >
                        <Pencil className="h-3 w-3" />
                      </Button>
                    </div>
                    <p className="mt-2 text-xs text-white/60">
                      {t("account.profilePicture.maxSize")}
                    </p>
                    <p className="text-xs text-white/60">
                      {t("account.profilePicture.acceptedTypes")}
                    </p>
                    {uploadProgress !== null && (
                      <div className="mt-2 h-1 w-full bg-white/10 rounded">
                        <div
                          className="h-1 bg-white rounded transition-all"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                    )}
                  </div>

                  {/* <div>
                    <div className="text-sm font-medium">
                      Dashboard Background Image
                    </div>
                    <div className="mt-3 h-28 w-28 overflow-hidden rounded-lg border border-white/20 relative">
                      <img
                        alt="background"
                        src="/AI-bg-clean.png"
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        className="absolute -right-2 -top-2 p-1 rounded-full bg-white/10 border border-white/20"
                      >
                        <X className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        className="absolute -right-2 -bottom-2 p-1 rounded-full bg-white/10 border border-white/20"
                      >
                        <Pencil className="h-3 w-3" />
                      </button>
                    </div>
                    <p className="mt-2 text-xs text-white/60">max 5mb</p>
                    <p className="text-xs text-white/60">
                      Accepted file type jpg. png. jpeg.
                    </p>
                  </div> */}
                </div>

                <div className="flex flex-col gap-3 mt-8 sm:flex-row sm:items-center sm:justify-end">
                  {onStartTour && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setOpen(false);
                        // Small delay to allow dialog to close before starting tour
                        setTimeout(() => onStartTour(), 300);
                      }}
                      className="bg-white/5 border-white/20 text-white hover:bg-white/10 rounded-full px-6"
                    >
                      <span className="flex items-center gap-2">
                        <HelpCircle className="h-4 w-4" />
                        {t("account.walkthrough.start", "Start Dashboard Tour")}
                      </span>
                    </Button>
                  )}
                  <Button
                    onClick={onSave}
                    disabled={saving || uploading}
                    className="bg-white text-black hover:bg-white/90 rounded-full px-6"
                  >
                    {saving
                      ? t("account.save.saving")
                      : uploading && uploadProgress !== null
                      ? t("account.save.uploading", {
                          progress: uploadProgress,
                        })
                      : t("account.save.saveChanges")}
                  </Button>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="security" className="mt-4 sm:mt-6">
              <DialogHeader className="flex items-center justify-between gap-3 sm:flex-col sm:items-start sm:gap-2">
                <DialogTitle className="text-xl font-semibold text-left sm:text-2xl">
                  {t("account.security.title")}
                </DialogTitle>
                <Button
                  onClick={() => onLogout()}
                  variant="ghost"
                  type="button"
                  className="flex items-center gap-2 rounded-full border border-red-400/30 bg-red-500/10 px-4 py-1.5 text-sm text-red-200 hover:bg-red-500/20 sm:hidden"
                >
                  <LogOut className="h-4 w-4" /> {t("account.logout")}
                </Button>
              </DialogHeader>
              <div className="mt-6">
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="prevPassword">
                      {t("account.security.prevPasswordLabel")}
                    </Label>
                    <Input
                      id="prevPassword"
                      type="password"
                      value={prevPassword}
                      onChange={(e) => setPrevPassword(e.target.value)}
                      className="mt-2 bg-white/5 border-white/10 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="newPassword">
                      {t("account.security.newPasswordLabel")}
                    </Label>
                    <div className="relative">
                      <Input
                        id="newPassword"
                        type={showNew ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="mt-2 bg-white/5 border-white/10 text-white pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNew((s) => !s)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
                        aria-label={
                          showNew
                            ? t("account.security.hidePassword")
                            : t("account.security.showPassword")
                        }
                      >
                        {showNew ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="confirmPassword">
                      {t("account.security.confirmPasswordLabel")}
                    </Label>
                    <div className="relative">
                      <Input
                        id="confirmPassword"
                        type={showConfirm ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        aria-invalid={
                          confirmPassword.length > 0 &&
                          newPassword !== confirmPassword
                        }
                        className="mt-2 bg-white/5 border-white/10 text-white pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirm((s) => !s)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
                        aria-label={
                          showConfirm
                            ? t("account.security.hidePassword")
                            : t("account.security.showPassword")
                        }
                      >
                        {showConfirm ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    {confirmPassword.length > 0 &&
                      newPassword !== confirmPassword && (
                        <p className="mt-1 text-xs text-red-400">
                          {t("account.security.passwordsMismatch")}
                        </p>
                      )}
                  </div>
                </div>

                <div className="flex flex-col gap-3 mt-6 sm:flex-row sm:items-center sm:justify-end">
                  <Button
                    type="button"
                    aria-disabled={!canConfirm}
                    data-disabled={!canConfirm}
                    className={`bg-white text-black hover:bg-white/90 rounded-full px-6 ${
                      !canConfirm ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                    onClick={async () => {
                      if (!canConfirm) {
                        if (!prevPassword) {
                          toast(t("account.security.enterPrevPasswordToast"));
                          return;
                        }
                        if (!newPassword || !confirmPassword) {
                          toast(t("account.security.fillNewConfirmToast"));
                          return;
                        }
                        if (newPassword !== confirmPassword) {
                          toast(t("account.security.mismatchToast"));
                          return;
                        }
                      }
                      if (!currentUser?.email) {
                        toast(t("account.security.noEmailToast"));
                        return;
                      }
                      try {
                        await sendPasswordResetEmail(auth, currentUser.email);
                        toast(t("account.security.resetEmailSent"), {
                          description: t("account.security.resetEmailDesc"),
                        });
                      } catch (e) {
                        console.error(e);
                        toast(t("account.security.resetFailed"));
                      }
                    }}
                  >
                    {t("account.security.confirmButton")}
                  </Button>
                </div>

                <div className="my-6 h-px w-full bg-white/10" />

                <div className="flex justify-start">
                  {/* <Button
                    type="button"
                    onClick={() => {
                      if (!currentUser?.email) {
                        toast("No email on account");
                        return;
                      }
                      // For now, reuse password reset email as placeholder for deletion confirmation
                      // In production, this should call a backend to send a secure deletion confirmation link.
                      sendPasswordResetEmail(auth, currentUser.email)
                        .then(() =>
                          toast("Deletion confirmation sent", {
                            description: "Check your email to continue.",
                          })
                        )
                        .catch((e) => {
                          console.error(e);
                          toast("Failed to send email");
                        });
                    }}
                    variant="destructive"
                    className="rounded-full px-6"
                  >
                    Delete Account
                  </Button> */}
                </div>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

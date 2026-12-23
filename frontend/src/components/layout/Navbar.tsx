import { Link } from "react-router"
import { Button } from "../ui/button"
import { useState } from "react"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog"
import { Field, FieldDescription, FieldGroup } from "../ui/field"
import { Label } from "../ui/label"
import { Input } from "../ui/input"
import { API_URL } from "@/lib/utils"

interface Login {
  username: string
  password: string
}
interface Signup extends Login {
  confirmPassword: string
}

export default function Navbar() {
  const [login, setLogin] = useState<Login>({
    username: "",
    password: "",
  })
  const [signup, setSignup] = useState<Signup>({
    username: "",
    password: "",
    confirmPassword: "",
  })
  const [errors, setErrors] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  })

  function handleLogin(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    setErrors({ ...errors, username: "", password: "" })

    // easy to check errors
    if (login.username.trim().length === 0)
      setErrors({ ...errors, username: "Please enter your username" })
    if (login.password.trim().length === 0)
      setErrors({ ...errors, password: "Please enter your password" })

    // return if theres any easy to check errors
    if (!Object.values(errors).every((value) => value === "")) return

    fetch(`${API_URL}/user/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(login),
    }).then(async (response) => {
      const data = await response.json()

      switch (response.status) {
        case 200:
          localStorage.setItem("id", data.id)
          window.location.replace("https://frdailyjournal.onrender.com/")
          break
        case 404:
          setErrors({ ...errors, username: data.message })
          break
        case 401:
          setErrors({ ...errors, password: data.message })
          break
      }
    })
  }
  function handleSignup(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    setErrors({ ...errors, username: "", password: "", confirmPassword: "" })

    // easy to check errors
    if (signup.username.trim().length === 0)
      setErrors({ ...errors, username: "Please enter a username" })
    if (signup.password.trim().length === 0)
      setErrors({ ...errors, password: "Please enter a password" })
    if (signup.confirmPassword.trim().length === 0)
      setErrors({ ...errors, confirmPassword: "Please re-enter password" })
    if (signup.password !== signup.confirmPassword)
      setErrors({ ...errors, confirmPassword: "Passwords do not match" })

    // return if theres any easy to check errors
    if (!Object.values(errors).every((value) => value === "")) return

    fetch(`${API_URL}/user/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(signup),
    }).then(async (response) => {
      const data = await response.json()

      switch (response.status) {
        case 200:
          localStorage.setItem("id", data.id)
          window.location.replace("https://frdailyjournal.onrender.com/")
          break
        case 409:
          setErrors({ ...errors, username: data.message })
          break
      }
    })
  }

  return (
    <>
      <nav className="flex items-center justify-center gap-3 bg-[#616850] p-3">
        <Link to="/">
          <h1 className="font-[PT_Serif] text-3xl text-white">Daily Journal</h1>
        </Link>
        <div className="flex gap-2">
          {localStorage.getItem("id") ? (
            <Button
              variant="outline"
              onClick={() => {
                localStorage.clear()
                window.location.replace("https://frdailyjournal.onrender.com/")
              }}
            >
              Logout
            </Button>
          ) : (
            <>
              <Dialog>
                <DialogTrigger
                  render={<Button variant="outline">Login</Button>}
                />
                <DialogContent className="w-[25%]">
                  <DialogHeader>
                    <DialogTitle>Login</DialogTitle>
                  </DialogHeader>
                  <form id="login" onSubmit={(e) => handleLogin(e)}>
                    <FieldGroup>
                      <Field>
                        <Label htmlFor="name-1">Username</Label>
                        <Input
                          type="text"
                          id="name-1"
                          name="name"
                          placeholder="Enter username"
                          value={login.username}
                          onChange={(e) =>
                            setLogin({ ...login, username: e.target.value })
                          }
                          {...(errors.username && { "aria-invalid": true })}
                          required
                        />
                        {errors.username && (
                          <FieldDescription>{errors.username}</FieldDescription>
                        )}
                      </Field>
                      <Field>
                        <Label htmlFor="password-1">Password</Label>
                        <Input
                          type="password"
                          id="password-1"
                          name="password"
                          placeholder="Enter password"
                          value={login.password}
                          onChange={(e) =>
                            setLogin({ ...login, password: e.target.value })
                          }
                          {...(errors.password && { "aria-invalid": true })}
                          required
                        />
                        {errors.password && (
                          <FieldDescription>{errors.password}</FieldDescription>
                        )}
                      </Field>
                    </FieldGroup>
                  </form>
                  <DialogFooter>
                    <DialogClose
                      render={<Button variant="outline">Cancel</Button>}
                    />
                    <Button type="submit" form="login">
                      Login
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Dialog>
                <DialogTrigger
                  render={<Button variant="outline">Sign-up</Button>}
                />
                <DialogContent className="w-[25%]">
                  <DialogHeader>
                    <DialogTitle>Sign-up</DialogTitle>
                  </DialogHeader>
                  <form id="login" onSubmit={(e) => handleSignup(e)}>
                    <FieldGroup>
                      <Field>
                        <Label htmlFor="name-1">Username</Label>
                        <Input
                          type="text"
                          id="name-1"
                          name="name"
                          placeholder="Enter username"
                          value={signup.username}
                          onChange={(e) =>
                            setSignup({ ...signup, username: e.target.value })
                          }
                          {...(errors.username && { "aria-invalid": true })}
                          required
                        />
                        {errors.username && (
                          <FieldDescription>{errors.username}</FieldDescription>
                        )}
                      </Field>
                      <Field>
                        <Label htmlFor="username-1">Password</Label>
                        <Input
                          type="password"
                          id="password-1"
                          name="password"
                          placeholder="Enter password"
                          value={signup.password}
                          onChange={(e) =>
                            setSignup({ ...signup, password: e.target.value })
                          }
                          {...(errors.password && { "aria-invalid": true })}
                          required
                        />
                        {errors.password && (
                          <FieldDescription>{errors.password}</FieldDescription>
                        )}
                      </Field>
                      <Field>
                        <Label htmlFor="confirmpassword-1">
                          Confirm password
                        </Label>
                        <Input
                          type="password"
                          id="confirmpassword-1"
                          name="confirmpassword"
                          placeholder="Re-enter password"
                          value={signup.confirmPassword}
                          onChange={(e) =>
                            setSignup({
                              ...signup,
                              confirmPassword: e.target.value,
                            })
                          }
                          {...(errors.confirmPassword && {
                            "aria-invalid": true,
                          })}
                          required
                        />
                        {errors.confirmPassword && (
                          <FieldDescription>
                            {errors.confirmPassword}
                          </FieldDescription>
                        )}
                      </Field>
                    </FieldGroup>
                  </form>
                  <DialogFooter>
                    <DialogClose
                      render={<Button variant="outline">Cancel</Button>}
                    />
                    <Button type="submit" form="login">
                      Sign-up
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </>
          )}
        </div>
      </nav>
    </>
  )
}

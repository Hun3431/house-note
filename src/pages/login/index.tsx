import { cn } from "cn-func";
import GoogleLogo from "../../components/icons/googleLogo";
import { useNavigate } from "react-router-dom";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../../firebase/config";
import { useSetAtom } from "jotai";
import { isLoginAtom } from "../../stores/auth";

const LoginPage = () => {
  const navigate = useNavigate();
  const setIsLogin = useSetAtom(isLoginAtom);

  const handleGoogleLogin = async () => {
    try {
      // Google 로그인 팝업을 통해 사용자 인증
      const result = await signInWithPopup(auth, googleProvider);
      console.log("User signed in:", result);
      setIsLogin(true);
      navigate("/", { replace: true });
    } catch (error) {
      // 로그인 실패 시 에러 처리
      console.error("Error signing in:", error);
      setIsLogin(false);
      alert("Login failed. Please try again.");
    }
  };

  const handleSkip = () => {
    navigate("/", { replace: true });
  };

  return (
    <div className="flex flex-col gap-4 p-4 h-full">
      <div className="flex-1 flex flex-col items-center justify-center gap-2">
        <div>img</div>
        <h1 className="text-2xl font-bold">Login Page</h1>
      </div>
      <div
        className={cn(
          "flex items-center gap-2.5",
          "p-4 bg-white cursor-pointer",
          "border border-gray-400 rounded-xl",
          ""
        )}
      >
        <GoogleLogo />
        <div
          className="flex-1 text-center font-semibold"
          onClick={handleGoogleLogin}
        >
          Google 계정으로 시작하기
        </div>
      </div>
      <button className="text-xs cursor-pointer" onClick={handleSkip}>
        다음에 할래요
      </button>
    </div>
  );
};

export default LoginPage;

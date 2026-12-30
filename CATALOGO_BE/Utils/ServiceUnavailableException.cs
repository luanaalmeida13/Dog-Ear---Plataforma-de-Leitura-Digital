namespace CATALOGO_BE.Utils;
public class ServiceUnavailableException : System.Exception
{
    public ServiceUnavailableException(){}
    public ServiceUnavailableException(string message) : base(message){}
    public ServiceUnavailableException(string message, System.Exception inner) : base(message, inner) {}
}
function FailureView({onRetry}) {
  return (
    <div
      style={{
        textAlign: 'center',
        padding: '40px',
      }}
    >
      <h2>
        Something Went Wrong
      </h2>

      <button
        type="button"
        onClick={onRetry}
      >
        Retry
      </button>
    </div>
  )
}

export default FailureView
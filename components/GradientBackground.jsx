const GradientBackground = ({ children, className, style }) => {
    return (
        <div
            style={{
                background: 'linear-gradient(180deg, #F1EBFF -48.14%, #FFFFFF 167.1%)',
                width: '100%',
                ...style,
            }}
            className={`${className}`}
        >
            {children}
        </div>
    );
};

export default GradientBackground;
